"use client";

import { trpc } from "@/trpc/client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import RichTextEditor from "../global/RichTextEditor";
import Image from "next/image";
import { ImageFile, Skill } from "@/types/work";
import { useFormik } from "formik";
import { Check, Plus, Upload, X, Loader2 } from "lucide-react";
import { Button, Input } from "../global";
import { ClientInfo } from "@/types/work";
import { NewClientData, ProjectFormProps } from "@/types/dashboard";



const SkillMultiSelect = ({
  selectedIds,
  skills,
  onToggle,
}: {
  selectedIds: string[];
  skills: Skill[] | undefined;
  onToggle: (id: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div
        className="w-full p-2 px-3 bg-white border border-gray-200 dark:border-gray-700 dark:bg-dark rounded-md cursor-pointer min-h-[48px] flex items-center"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedIds.length === 0 ? (
          <span className="text-gray-400 dark:text-gray-500">Select skills...</span>
        ) : (
          <div className="flex flex-wrap gap-1">
            {selectedIds.map((id) => {
              const skill = skills?.find((s) => s.id === id);
              return (
                <span
                  key={id}
                  className="bg-primary text-white px-2 py-1 rounded text-sm flex items-center gap-1"
                >
                  {skill?.name || id}
                  <X
                    className="w-3 h-3 cursor-pointer hover:bg-primary-light rounded"
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggle(id);
                    }}
                  />
                </span>
              );
            })}
          </div>
        )}
      </div>
      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {skills?.map((skill) => (
            <div
              key={skill.id}
              className="flex items-center p-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
              onClick={() => onToggle(skill.id)}
            >
              <div className="flex items-center justify-center w-4 h-4 mr-2 border border-gray-300 rounded">
                {selectedIds.includes(skill.id) && <Check className="w-3 h-3 text-primary" />}
              </div>
              <span className="text-deep-dark dark:text-light-gray">{skill.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


const ClientSelector = ({
  selectedId,
  clients,
  onSelect,
  onCreateClient,
  isCreating,
}: {
  selectedId: string;
  clients: ClientInfo[] | undefined;
  onSelect: (id: string) => void;
  onCreateClient: (data: NewClientData) => void;
  isCreating: boolean;
}) => {
  const [showAddClient, setShowAddClient] = useState(false);
  const [newClientData, setNewClientData] = useState<NewClientData>({
    name: "",
    company: "",
    email: "",
    phone: "",
    website: "",
  });

  const handleAddClient = () => {
    if (!newClientData.name.trim()) {
      toast.error("Client name is required");
      return;
    }
    onCreateClient(newClientData);
    // Note: showAddClient will be closed by parent on success
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <select
          value={selectedId || ""}
          onChange={(e) => onSelect(e.target.value)}
          className="flex-1 p-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-deep-dark dark:text-light-gray rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
        >
          <option value="">Select Client...</option>
          {clients?.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name} {client.company && `(${client.company})`}
            </option>
          ))}
        </select>
        <Button
          type="button"
          varients="Outline"
          className="px-3 py-2 flex items-center gap-2"
          onClick={() => setShowAddClient(!showAddClient)}
        >
          <Plus className="w-4 h-4 mr-1" />
          Add New
        </Button>
      </div>

      {showAddClient && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-3">
          <h4 className="font-medium text-deep-dark dark:text-white">Add New Client</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input
              type="text"
              placeholder="Client Name *"
              value={newClientData.name}
              inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
              onChange={(e) => setNewClientData((prev) => ({ ...prev, name: e.target.value }))}
            />
            <Input
              type="text"
              placeholder="Company"
              value={newClientData.company}
              inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
              onChange={(e) => setNewClientData((prev) => ({ ...prev, company: e.target.value }))}
            />
            <Input
              type="email"
              placeholder="Email"
              value={newClientData.email}
              inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
              onChange={(e) => setNewClientData((prev) => ({ ...prev, email: e.target.value }))}
            />
            <Input
              type="tel"
              placeholder="Phone"
              value={newClientData.phone}
              inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
              onChange={(e) => setNewClientData((prev) => ({ ...prev, phone: e.target.value }))}
            />
            <Input
              type="url"
              placeholder="Website"
              value={newClientData.website}
              inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
              onChange={(e) => setNewClientData((prev) => ({ ...prev, website: e.target.value }))}
            />
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              varients="filled"
              className="text-sm px-4 py-2"
              onClick={handleAddClient}
              disabled={isCreating}
            >
              {isCreating ? "Adding..." : "Add Client"}
            </Button>
            <Button
              type="button"
              varients="Outline"
              className="text-sm px-4 py-2"
              onClick={() => setShowAddClient(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function ProjectForm({ id }: ProjectFormProps) {
  const router = useRouter();
  const isEditing = Boolean(id);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isInitialized = useRef(false);

  const { data: skills } = trpc.skills.getAll.useQuery();
  const { data: services } = trpc.services.getAll.useQuery();
  const { data: clients } = trpc.clients.getAll.useQuery();
  const { data: projectData, isLoading: isLoadingProject } = trpc.work.getById.useQuery(
    { id: id as string },
    { enabled: isEditing },
  );

  const [isUploading, setIsUploading] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<ImageFile[]>([]);

  const utils = trpc.useUtils();

  const createMutation = trpc.work.create.useMutation({
    onSuccess: () => {
      toast.success("Project created successfully");
      utils.work.getAll.invalidate();
      router.push("/admin/work");
    },
    onError: (err) => toast.error(err.message),
  });

  const updateMutation = trpc.work.update.useMutation({
    onSuccess: () => {
      toast.success("Project updated successfully");
      utils.work.getAll.invalidate();
      router.push("/admin/work");
    },
    onError: (err) => toast.error(err.message),
  });

  const createClientMutation = trpc.clients.create.useMutation({
    onSuccess: (newClient) => {
      toast.success("Client added successfully");
      utils.clients.getAll.invalidate();
      formik.setFieldValue("clientId", newClient.id);
    },
    onError: (err) => toast.error(err.message),
  });

  const formik = useFormik({
    initialValues: {
      title: "",
      images: [] as string[],
      description: "",
      skillIds: [] as string[],
      serviceId: "",
      url: "",
      githubRepo: "",
      clientId: "",
    },
    onSubmit: async (values) => {
      if (isEditing && id) {
        updateMutation.mutate({ id, ...values });
      } else {
        createMutation.mutate(values);
      }
    },
  });

  useEffect(() => {
    if (projectData && !isInitialized.current) {
      formik.setValues({
        title: projectData.title,
        images: projectData.images,
        description: projectData.description,
        skillIds: projectData.skills.map((s) => s.id),
        serviceId: projectData.serviceId || "",
        url: projectData.url || "",
        githubRepo: projectData.githubRepo || "",
        clientId: projectData.clientId || "",
      });
      setUploadedImages(
        projectData.images.map((url) => ({
          id: url,
          preview: url,
        })),
      );
      isInitialized.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectData]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setIsUploading(true);
    try {
      const newUrls: string[] = [];
      const newImageFiles: ImageFile[] = [];

      for (const file of files) {
        const fd = new FormData();
        fd.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: fd,
        });

        if (!res.ok) throw new Error("Upload failed");
        const data = await res.json();

        newUrls.push(data.url);
        newImageFiles.push({
          id: data.url,
          preview: data.url,
        });
      }

      setUploadedImages((prev) => [...prev, ...newImageFiles]);
      formik.setFieldValue("images", [...formik.values.images, ...newUrls]);
      toast.success(`${files.length} image(s) uploaded`);
    } catch {
      toast.error("Upload failed");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const removeImage = (imageId: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== imageId));
    formik.setFieldValue(
      "images",
      formik.values.images.filter((url) => url !== imageId),
    );
  };

  const toggleSkill = (skillId: string) => {
    const currentIds = formik.values.skillIds || [];
    const isSelected = currentIds.includes(skillId);
    let newSelection;
    if (isSelected) {
      newSelection = currentIds.filter((id) => id !== skillId);
    } else {
      newSelection = [...currentIds, skillId];
    }
    formik.setFieldValue("skillIds", newSelection);
  };

  if (isLoadingProject) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen transition-colors duration-300">
      <div className="container mx-auto px-4 py-6">
        <div className="mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-dark dark:text-white">
              {isEditing ? "Edit Project" : "Create New Project"}
            </h1>
          </div>

          <form onSubmit={formik.handleSubmit} className="space-y-6">
            <div className="rounded-lg">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Title *
                </label>
                <Input
                  type="text"
                  placeholder="Enter project title"
                  {...formik.getFieldProps("title")}
                  inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Images *
                </label>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label
                      htmlFor="image-upload"
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Upload className="w-4 h-4" />
                      {isUploading ? "Uploading..." : "Upload Images"}
                    </label>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {uploadedImages.map((image) => (
                      <div
                        key={image.id}
                        className="relative group aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden"
                      >
                        <Image
                          src={image.preview}
                          alt="Preview"
                          width={200}
                          height={200}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all flex items-center justify-center">
                          <button
                            type="button"
                            className="opacity-0 group-hover:opacity-100 p-1.5 bg-red-500 text-white rounded-lg"
                            onClick={() => removeImage(image.id)}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Project Description *
                </label>
                <RichTextEditor
                  content={formik.values.description}
                  onChange={(value) => formik.setFieldValue("description", value)}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Skills/Technologies *
                  </label>
                  <SkillMultiSelect
                    selectedIds={formik.values.skillIds}
                    skills={skills}
                    onToggle={toggleSkill}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Service Type *
                  </label>
                  <select
                    value={formik.values.serviceId}
                    onChange={(e) => formik.setFieldValue("serviceId", e.target.value)}
                    className="p-3 w-full border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark text-gray-900 dark:text-white"
                    required
                  >
                    <option value="">Select Service...</option>
                    {services?.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Live Demo URL
                  </label>
                  <Input
                    type="url"
                    placeholder="https://..."
                    value={formik.values.url}
                    onChange={(e) => formik.setFieldValue("url", e.target.value)}
                    inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    GitHub Repository
                  </label>
                  <Input
                    type="url"
                    placeholder="https://github.com/..."
                    value={formik.values.githubRepo}
                    onChange={(e) => formik.setFieldValue("githubRepo", e.target.value)}
                    inputClassName="p-2 px-3 border border-gray-200 dark:border-gray-700 rounded-md dark:bg-dark"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Client Information
                </label>
                <ClientSelector
                  selectedId={formik.values.clientId}
                  clients={clients}
                  onSelect={(id) => formik.setFieldValue("clientId", id)}
                  onCreateClient={(data) => createClientMutation.mutate(data)}
                  isCreating={createClientMutation.isPending}
                />
              </div>

              <div className="flex justify-end gap-4 pt-6 mt-8 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="button"
                  varients="Outline"
                  className="px-6 py-2"
                  onClick={() => router.push("/admin/work")}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  varients="filled"
                  className="px-6 py-2"
                  disabled={
                    formik.isSubmitting || createMutation.isPending || updateMutation.isPending
                  }
                >
                  {formik.isSubmitting
                    ? "Saving..."
                    : isEditing
                      ? "Update Project"
                      : "Create Project"}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
