"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import BloodGroupSelect from "@/components/shared/blood-group-select";
import FieldError from "@/components/shared/field-error";
import LocationSelect from "@/components/shared/location-select";
import { apiFetch, getErrorMessage } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { BLOOD_GROUPS } from "@/lib/constants";
import { getTodayInDhaka } from "@/lib/format";
import type { DonationRequest } from "@/lib/types";

const buildSchema = (mode: "create" | "edit") =>
  z.object({
    recipientName: z.string().trim().min(2, "Recipient name is required"),
    recipientDistrict: z.string().min(1, "Select recipient district"),
    recipientUpazila: z.string().min(1, "Select recipient upazila"),
    hospitalName: z.string().trim().min(2, "Hospital name is required"),
    fullAddress: z.string().trim().min(5, "Enter the full address"),
    bloodGroup: z
      .string()
      .refine(
        (v) => (BLOOD_GROUPS as readonly string[]).includes(v),
        "Select a blood group",
      ),
    // নতুন রিকোয়েস্টে অতীতের তারিখ চলবে না, edit-এ চলবে (সার্ভারের নিয়মের মতো)
    donationDate:
      mode === "create"
        ? z
            .string()
            .min(1, "Select a donation date")
            .refine((v) => v >= getTodayInDhaka(), "Date cannot be in the past")
        : z.string().min(1, "Select a donation date"),
    donationTime: z.string().min(1, "Select a donation time"),
    requestMessage: z
      .string()
      .trim()
      .min(10, "Please explain why blood is needed (at least 10 characters)"),
  });

const schemas = { create: buildSchema("create"), edit: buildSchema("edit") };

type RequestValues = z.infer<typeof schemas.create>;

const emptyValues: RequestValues = {
  recipientName: "",
  recipientDistrict: "",
  recipientUpazila: "",
  hospitalName: "",
  fullAddress: "",
  bloodGroup: "",
  donationDate: "",
  donationTime: "",
  requestMessage: "",
};

const toFormValues = (r: DonationRequest): RequestValues => ({
  recipientName: r.recipientName,
  recipientDistrict: r.recipientDistrict,
  recipientUpazila: r.recipientUpazila,
  hospitalName: r.hospitalName,
  fullAddress: r.fullAddress,
  bloodGroup: r.bloodGroup,
  donationDate: r.donationDate,
  donationTime: r.donationTime,
  requestMessage: r.requestMessage,
});

// request দিলে edit মোড, না দিলে create মোড
export default function RequestForm({
  request,
}: {
  request?: DonationRequest;
}) {
  const mode = request ? "edit" : "create";
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const isBlocked = user?.status === "blocked";

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<RequestValues>({
    resolver: zodResolver(schemas[mode]),
    defaultValues: request ? toFormValues(request) : emptyValues,
  });

  const onSubmit = async (values: RequestValues) => {
    if (isBlocked) return;

    try {
      if (request) {
        await apiFetch(`/donation-requests/${request.id}`, {
          method: "PATCH",
          body: JSON.stringify(values),
        });
        toast.success("Donation request updated successfully");
      } else {
        await apiFetch("/donation-requests", {
          method: "POST",
          body: JSON.stringify(values),
        });
        toast.success("Donation request created successfully");
      }

      await queryClient.invalidateQueries({ queryKey: ["donation-requests"] });

      if (request) router.back();
      else router.push("/dashboard");
    } catch (err) {
      toast.error(
        getErrorMessage(
          err,
          request ? "Failed to update request" : "Failed to create request",
        ),
      );
    }
  };

  return (
    <Card>
      <CardContent className="space-y-6 py-6">
        {isBlocked && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive"
          >
            <ShieldAlert className="mt-0.5 size-4 shrink-0" />
            <p>
              Your account is blocked, so you cannot{" "}
              {request ? "edit" : "create"} donation requests. Please contact an
              admin.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <fieldset disabled={isBlocked || isSubmitting} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="requesterName">Requester name</Label>
                <Input
                  id="requesterName"
                  value={request?.requesterName ?? user?.name ?? ""}
                  readOnly
                  disabled
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="requesterEmail">Requester email</Label>
                <Input
                  id="requesterEmail"
                  value={request?.requesterEmail ?? user?.email ?? ""}
                  readOnly
                  disabled
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="recipientName">Recipient name</Label>
                <Input
                  id="recipientName"
                  placeholder="Who needs the blood?"
                  {...register("recipientName")}
                />
                <FieldError message={errors.recipientName?.message} />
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
                      disabled={isBlocked}
                    />
                  )}
                />
                <FieldError message={errors.bloodGroup?.message} />
              </div>
            </div>

            <div className="space-y-2">
              <LocationSelect
                idPrefix="recipient"
                divisionLabel="Recipient division"
                districtLabel="Recipient district"
                upazilaLabel="Recipient upazila"
                disabled={isBlocked}
                district={watch("recipientDistrict")}
                upazila={watch("recipientUpazila")}
                onChange={({ district, upazila }) => {
                  setValue("recipientDistrict", district, {
                    shouldValidate: isSubmitted,
                  });
                  setValue("recipientUpazila", upazila, {
                    shouldValidate: isSubmitted,
                  });
                }}
              />
              <FieldError
                message={
                  errors.recipientDistrict?.message ??
                  errors.recipientUpazila?.message
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="hospitalName">Hospital name</Label>
                <Input
                  id="hospitalName"
                  placeholder="e.g. Dhaka Medical College Hospital"
                  {...register("hospitalName")}
                />
                <FieldError message={errors.hospitalName?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fullAddress">Full address</Label>
                <Input
                  id="fullAddress"
                  placeholder="e.g. Zahir Raihan Rd, Dhaka"
                  {...register("fullAddress")}
                />
                <FieldError message={errors.fullAddress?.message} />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="donationDate">Donation date</Label>
                <Input
                  id="donationDate"
                  type="date"
                  min={mode === "create" ? getTodayInDhaka() : undefined}
                  {...register("donationDate")}
                />
                <FieldError message={errors.donationDate?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="donationTime">Donation time</Label>
                <Input
                  id="donationTime"
                  type="time"
                  {...register("donationTime")}
                />
                <FieldError message={errors.donationTime?.message} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="requestMessage">Request message</Label>
              <Textarea
                id="requestMessage"
                rows={5}
                placeholder="Explain in detail why blood is needed"
                {...register("requestMessage")}
              />
              <FieldError message={errors.requestMessage?.message} />
            </div>

            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              {request && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
              )}
              <Button type="submit" disabled={isBlocked || isSubmitting}>
                {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                {request
                  ? isSubmitting
                    ? "Updating..."
                    : "Update donation request"
                  : isSubmitting
                    ? "Requesting..."
                    : "Request"}
              </Button>
            </div>
          </fieldset>
        </form>
      </CardContent>
    </Card>
  );
}
