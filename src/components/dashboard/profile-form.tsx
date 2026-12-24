"use client";

import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { ImagePlus, Loader2, Pencil } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import BloodGroupSelect from "@/components/shared/blood-group-select";
import FieldError from "@/components/shared/field-error";
import LocationSelect from "@/components/shared/location-select";
import { apiFetch } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/constants";
import { getInitials } from "@/lib/format";
import { uploadToImgBB } from "@/lib/imgbb";
import type { ApiResponse, Profile } from "@/lib/types";

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  bloodGroup: z
    .string()
    .refine(
      (v) => (BLOOD_GROUPS as readonly string[]).includes(v),
      "Select your blood group",
    ),
  district: z.string().min(1, "Select your district"),
  upazila: z.string().min(1, "Select your upazila"),
});

type ProfileValues = z.infer<typeof schema>;

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

const toFormValues = (p: Profile): ProfileValues => ({
  name: p.name,
  bloodGroup: p.bloodGroup,
  district: p.district,
  upazila: p.upazila,
});

export default function ProfileForm() {
  const { refetch: refetchSession } = authClient.useSession();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [loadError, setLoadError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [avatarError, setAvatarError] = useState("");

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<ProfileValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", bloodGroup: "", district: "", upazila: "" },
  });

  useEffect(() => {
    let ignore = false;

    apiFetch<ApiResponse<Profile>>("/users/me")
      .then((res) => {
        if (ignore) return;
        setProfile(res.data);
        reset(toFormValues(res.data));
      })
      .catch((err) => {
        if (!ignore) {
          setLoadError(
            err instanceof Error ? err.message : "Failed to load profile",
          );
        }
      });

    return () => {
      ignore = true;
    };
  }, [reset]);

  const stopEditing = () => {
    if (preview) URL.revokeObjectURL(preview);
    setAvatarFile(null);
    setPreview("");
    setAvatarError("");
    setIsEditing(false);
  };

  const handleCancel = () => {
    if (profile) reset(toFormValues(profile));
    stopEditing();
  };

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
    setAvatarFile(file);
    setPreview(URL.createObjectURL(file));
    setAvatarError("");
  };

  const onSubmit = async (values: ProfileValues) => {
    try {
      const payload: Record<string, string> = { ...values };
      if (avatarFile) payload.image = await uploadToImgBB(avatarFile);

      const res = await apiFetch<ApiResponse<Profile>>("/users/me", {
        method: "PATCH",
        body: JSON.stringify(payload),
      });

      setProfile(res.data);
      reset(toFormValues(res.data));
      stopEditing();
      await refetchSession();
      toast.success("Profile updated successfully");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to update profile",
      );
    }
  };

  if (loadError) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-4 py-12 text-center">
          <p className="text-destructive">{loadError}</p>
          <Button variant="outline" onClick={() => window.location.reload()}>
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="space-y-6 py-8">
          <div className="flex items-center gap-4">
            <Skeleton className="size-20 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-56" />
            </div>
          </div>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </CardContent>
      </Card>
    );
  }

  const avatarSrc = preview || profile.image || undefined;

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="size-20">
            <AvatarImage src={avatarSrc} alt={profile.name} />
            <AvatarFallback className="bg-muted text-lg">
              {getInitials(profile.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0 space-y-2">
            <p className="truncate font-heading text-xl font-semibold">
              {profile.name}
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="capitalize">
                {profile.role}
              </Badge>
              <Badge
                variant={
                  profile.status === "blocked" ? "destructive" : "default"
                }
                className={
                  profile.status === "active"
                    ? "bg-accent text-accent-foreground"
                    : ""
                }
              >
                {profile.status}
              </Badge>
            </div>
          </div>
        </div>

        {!isEditing && (
          <Button
            onClick={() => setIsEditing(true)}
            className="w-full sm:w-auto"
          >
            <Pencil className="size-4" />
            Edit profile
          </Button>
        )}
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" disabled={!isEditing} {...register("name")} />
              <FieldError message={errors.name?.message} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" value={profile.email} disabled readOnly />
              <p className="text-xs text-muted-foreground">
                Email cannot be changed.
              </p>
            </div>
          </div>

          {isEditing && (
            <div className="space-y-2">
              <Label htmlFor="avatar">Change profile photo (optional)</Label>
              <div className="flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-full border border-dashed bg-muted text-muted-foreground">
                  <ImagePlus className="size-5" />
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
          )}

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
                  disabled={!isEditing}
                />
              )}
            />
            <FieldError message={errors.bloodGroup?.message} />
          </div>

          <div className="space-y-2">
            <LocationSelect
              idPrefix="profile"
              disabled={!isEditing}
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

          {isEditing && (
            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                {isSubmitting ? "Saving..." : "Save changes"}
              </Button>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
