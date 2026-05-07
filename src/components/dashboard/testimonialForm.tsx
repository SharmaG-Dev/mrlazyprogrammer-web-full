"use client";
import React, { ChangeEvent, useState } from "react";
import { useFormik } from "formik";
import { Input, Button } from "../global";
import toast from "react-hot-toast";
import Image from "next/image";
import { trpc } from "@/trpc/client";
import { Loader2, Upload, User, X } from "lucide-react";
import { TestimonialFormProps, TestimonialInput } from "@/types/testimonials";



const TestimonialForm: React.FC<TestimonialFormProps> = ({ onAdd }) => {
  const [preview, setPreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);

  const { data: clients } = trpc.clients.getAll.useQuery();

  const formik = useFormik<TestimonialInput>({
    initialValues: {
      message: "",
      userName: "",
      profession: "",
      company: "",
      image: "",
      clientId: "",
    },
    onSubmit: async (values, helpers) => {
      if (!values.userName.trim() || !values.message.trim()) {
        toast.error("Name and message are required");
        return;
      }
      onAdd(values);
      helpers.resetForm();
      setPreview("");
    },
  });

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      formik.setFieldValue("image", data.url);
      setPreview(data.url);
      toast.success("Image uploaded");
    } catch {
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const handleClientSelect = (clientId: string) => {
    formik.setFieldValue("clientId", clientId);
    if (clientId) {
      const client = clients?.find((c) => c.id === clientId);
      if (client) {
        formik.setFieldValue("userName", client.name);
        formik.setFieldValue("company", client.company || "");
        if (client.image) {
          formik.setFieldValue("image", client.image);
          setPreview(client.image);
        }
      }
    }
  };

  const baseInput =
    "w-full rounded-xl p-3 border bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 border-gray-200 dark:border-gray-800 transition-all";
  const baseLabel = "text-xs font-bold uppercase tracking-widest text-gray-400 ml-1";

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="rounded-3xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 p-6 shadow-xl"
    >
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Add Review</h2>

      <div className="space-y-4">
        <div className="space-y-1">
          <label className={baseLabel}>Link to Client</label>
          <select
            value={formik.values.clientId}
            onChange={(e) => handleClientSelect(e.target.value)}
            className={baseInput}
          >
            <option value="">Select Existing Client (Optional)</option>
            {clients?.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1">
          <label className={baseLabel} htmlFor="message">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className={baseInput}
            placeholder="What did they say?"
            value={formik.values.message}
            onChange={formik.handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className={baseLabel} htmlFor="userName">
              User Name *
            </label>
            <Input
              id="userName"
              name="userName"
              type="text"
              inputClassName={baseInput}
              placeholder="Jane Doe"
              value={formik.values.userName}
              onChange={formik.handleChange}
              required
            />
          </div>

          <div className="space-y-1">
            <label className={baseLabel} htmlFor="profession">
              Profession
            </label>
            <Input
              id="profession"
              name="profession"
              type="text"
              inputClassName={baseInput}
              placeholder="e.g. CEO"
              value={formik.values.profession}
              onChange={formik.handleChange}
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className={baseLabel} htmlFor="company">
            Company
          </label>
          <Input
            id="company"
            name="company"
            type="text"
            inputClassName={baseInput}
            placeholder="e.g. Google"
            value={formik.values.company}
            onChange={formik.handleChange}
          />
        </div>

        <div className="space-y-2">
          <label className={baseLabel}>User Photo</label>
          <div className="flex items-center gap-4">
            <div className="relative group">
              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                {preview ? (
                  <Image
                    src={preview}
                    alt="Preview"
                    height={100}
                    width={100}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="text-gray-400" />
                )}
              </div>
              {preview && (
                <button
                  type="button"
                  onClick={() => {
                    setPreview("");
                    formik.setFieldValue("image", "");
                  }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={12} />
                </button>
              )}
            </div>

            <div className="flex-1">
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileUpload}
              />
              <label
                htmlFor="image-upload"
                className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-dashed border-gray-300 dark:border-gray-700 rounded-xl cursor-pointer hover:border-primary/50 transition-all text-sm font-medium"
              >
                {isUploading ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <Upload size={16} />
                )}
                {isUploading ? "Uploading..." : "Upload Photo"}
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Button
          type="submit"
          varients="filled"
          className="w-full py-4 rounded-2xl font-bold shadow-lg shadow-primary/20"
          disabled={formik.isSubmitting || isUploading}
        >
          Save Testimonial
        </Button>
      </div>
    </form>
  );
};

export default TestimonialForm;
