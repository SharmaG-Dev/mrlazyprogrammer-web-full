"use client";

import { Button, Container, Input } from "../global";
import { useFormik } from "formik";
import { toast } from "sonner";
import { trpc } from "@/trpc/client";
import { contactSchema } from "@/validators/validation.schema";
import * as zod from "zod";

export default function ContactForm() {
  const mutation = trpc.contact.create.useMutation({
    onSuccess: () => {
      toast.success("Message sent successfully! We'll get back to you soon.", {
        description: "Your inquiry has been recorded in our system.",
      });
      formik.resetForm();
    },
    onError: (error) => {
      toast.error("Failed to send message", {
        description: error.message,
      });
    },
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    validate: (values) => {
      try {
        contactSchema.parse(values);
      } catch (error) {
        if (error instanceof zod.ZodError) {
          return error.flatten().fieldErrors;
        }
      }
      return {};
    },
    onSubmit: async (values) => {
      mutation.mutate(values);
    },
  });

  return (
    <Container>
      <form onSubmit={formik.handleSubmit} className="p-4 sm:p-6 md:p-8 lg:p-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <Input
              type="text"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              inputClassName="w-full outline-none bg-transparent"
              placeholder="Full Name"
              outerClasName={`w-full p-2 px-4 border-2 rounded dark:border-custom-gray transition-colors ${
                formik.touched.name && formik.errors.name
                  ? "border-red-500 dark:border-red-500"
                  : "focus-within:border-primary"
              }`}
            />
            {formik.touched.name && formik.errors.name && (
              <div className="text-red-500 text-xs mt-1 font-medium">
                {formik.errors.name as string}
              </div>
            )}
          </div>

          <div>
            <Input
              type="email"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              inputClassName="w-full outline-none bg-transparent"
              placeholder="Email Address"
              outerClasName={`w-full p-2 px-4 border-2 rounded dark:border-custom-gray transition-colors ${
                formik.touched.email && formik.errors.email
                  ? "border-red-500 dark:border-red-500"
                  : "focus-within:border-primary"
              }`}
            />
            {formik.touched.email && formik.errors.email && (
              <div className="text-red-500 text-xs mt-1 font-medium">
                {formik.errors.email as string}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <Input
              type="text"
              name="subject"
              value={formik.values.subject}
              onChange={formik.handleChange}
              inputClassName="w-full outline-none bg-transparent"
              placeholder="Subject"
              outerClasName={`w-full p-2 px-4 border-2 rounded dark:border-custom-gray transition-colors ${
                formik.touched.subject && formik.errors.subject
                  ? "border-red-500 dark:border-red-500"
                  : "focus-within:border-primary"
              }`}
            />
            {formik.touched.subject && formik.errors.subject && (
              <div className="text-red-500 text-xs mt-1 font-medium">
                {formik.errors.subject as string}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <textarea
              name="message"
              value={formik.values.message}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Your Message"
              rows={6}
              className={`w-full p-3 px-4 bg-transparent border-2 dark:border-custom-gray outline-none rounded transition-colors resize-none ${
                formik.touched.message && formik.errors.message
                  ? "border-red-500 dark:border-red-500"
                  : "focus:border-primary"
              }`}
            />
            {formik.touched.message && formik.errors.message && (
              <div className="text-red-500 text-xs mt-1 font-medium">
                {formik.errors.message as string}
              </div>
            )}
          </div>

          <div className="md:col-span-2">
            <Button
              type="submit"
              varients="filled"
              className="w-full md:w-auto p-2.5 px-8  disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              disabled={formik.isSubmitting || mutation.isPending}
            >
              {formik.isSubmitting || mutation.isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending...
                </div>
              ) : (
                "Send Message"
              )}
            </Button>
          </div>
        </div>
      </form>
    </Container>
  );
}
