"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ImagePlus, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import BloodGroupSelect from "@/components/shared/blood-group-select";
import LocationSelect from "@/components/shared/location-select";
import { PasswordInput } from "@/components/shared/password-input";
import FieldError from "@/components/shared/field-error";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/constants";
import { uploadToImgBB } from "@/lib/imgbb";
import { getSafeRedirect } from "@/lib/redirect";

const schema = z
  .object({
    name: z.string().trim().min(2, "Name must be at least 2 characters"),
    email: z.string().trim().email("Enter a valid email address"),
    bloodGroup: z
      .string()
      .refine(
        (v) => (BLOOD_GROUPS as readonly string[]).includes(v),
        "Select your blood group",
      ),
    district: z.string().min(1, "Select your district"),
    upazila: z.string().min(1, "Select your upazila"),
    password: z
      .string()
      .min(6, "Password must be at least 6 characters")
      .regex(/[A-Z]/, "Include at least one uppercase letter")
      .regex(/[a-z]/, "Include at least one lowercase letter"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterValues = z.infer<typeof schema>;

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

export default function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  const [avatar, setAvatar] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [avatarError, setAvatarError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<RegisterValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      bloodGroup: "",
      district: "",
      upazila: "",
      password: "",
      confirmPassword: "",
    },
  });

  const handleAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAvatarError("Please choose an image file");
      return;
    }
    if (file.size > MAX_AVATAR_SIZE) {
      setAvatarError("Image must be smaller than 5 MB");
      return;
    }

    if (preview) URL.revokeObjectURL(preview);
    setAvatar(file);
    setPreview(URL.createObjectURL(file));
    setAvatarError("");
  };

  const onSubmit = async (values: RegisterValues) => {
    if (!avatar) {
      setAvatarError("Please upload a profile photo");
      return;
    }

    try {
      const image = await uploadToImgBB(avatar);

      const { error } = await authClient.signUp.email({
        name: values.name,
        email: values.email,
        password: values.password,
        image,
        bloodGroup: values.bloodGroup,
        district: values.district,
        upazila: values.upazila,
      });

      if (error) {
        toast.error(error.message ?? "Registration failed");
        return;
      }

      toast.success("Welcome to Dhomoni!");
      router.push(getSafeRedirect(callbackUrl));
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const loginHref = callbackUrl
    ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
    : "/login";

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl">Create your account</h1>
        <p className="text-muted-foreground">
          Register as a donor. It takes less than a minute.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, () => {
          if (!avatar) setAvatarError("Please upload a profile photo");
        })}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full name</Label>
            <Input
              id="name"
              placeholder="Your name"
              autoComplete="name"
              {...register("name")}
            />
            <FieldError message={errors.name?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email")}
            />
            <FieldError message={errors.email?.message} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="avatar">Profile photo</Label>
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-dashed bg-muted text-muted-foreground">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  alt="Avatar preview"
                  className="size-full object-cover"
                />
              ) : (
                <ImagePlus className="size-6" />
              )}
            </div>
            <Input
              id="avatar"
              type="file"
              accept="image/*"
              onChange={handleAvatar}
            />
          </div>
          <FieldError message={avatarError} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="bloodGroup">Blood group</Label>
          <Controller
            control={control}
            name="bloodGroup"
            render={({ field }) => (
              <BloodGroupSelect
                id="bloodGroup"
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
          <FieldError message={errors.bloodGroup?.message} />
        </div>

        <div className="space-y-2">
          <LocationSelect
            idPrefix="register"
            district={watch("district")}
            upazila={watch("upazila")}
            onChange={({ district, upazila }) => {
              setValue("district", district, { shouldValidate: isSubmitted });
              setValue("upazila", upazila, { shouldValidate: isSubmitted });
            }}
          />
          <FieldError
            message={errors.district?.message ?? errors.upazila?.message}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              placeholder="••••••"
              autoComplete="new-password"
              {...register("password")}
            />
            <FieldError message={errors.password?.message} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <PasswordInput
              id="confirmPassword"
              placeholder="••••••"
              autoComplete="new-password"
              {...register("confirmPassword")}
            />
            <FieldError message={errors.confirmPassword?.message} />
          </div>
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="size-4 animate-spin" />}
          {isSubmitting ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href={loginHref}
          className="font-medium text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
