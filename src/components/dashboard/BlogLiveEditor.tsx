"use client";

import { useState, useRef, useEffect } from "react";
import { trpc } from "@/trpc/client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Save, ArrowLeft, X, Loader2, Eye, EyeOff, Plus, Check } from "lucide-react";
import Image from "next/image";
import { Container } from "../global";
import RichTextEditor from "../global/RichTextEditor";
import clsx from "clsx";
import { Skill } from "@/types/work";
import { BlogLiveEditorProps } from "@/types/dashboard";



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
                className="flex flex-wrap gap-2 items-center p-3 rounded-2xl bg-gray-50 dark:bg-dark/50 border border-gray-100 dark:border-gray-800 cursor-pointer transition-all hover:bg-white dark:hover:bg-dark"
                onClick={() => setIsOpen(!isOpen)}
            >
                {selectedIds.length === 0 ? (
                    <span className="text-gray-400 text-sm">Select related skills (optional)...</span>
                ) : (
                    selectedIds.map((id) => {
                        const skill = skills?.find((s) => s.id === id);
                        return (
                            <span
                                key={id}
                                className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold flex items-center gap-2"
                            >
                                {skill?.name}
                                <X
                                    size={12}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onToggle(id);
                                    }}
                                    className="hover:text-red-500"
                                />
                            </span>
                        );
                    })
                )}
            </div>
            {isOpen && (
                <div className="absolute z-[70] w-full mt-2 bg-white dark:bg-dark border border-gray-100 dark:border-gray-800 rounded-2xl shadow-2xl p-4 grid grid-cols-2 gap-2 animate-in fade-in zoom-in duration-200">
                    {skills?.map((skill) => (
                        <div
                            key={skill.id}
                            onClick={() => onToggle(skill.id)}
                            className={clsx(
                                "flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all",
                                selectedIds.includes(skill.id)
                                    ? "bg-primary/10 text-primary"
                                    : "hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500",
                            )}
                        >
                            <div
                                className={clsx(
                                    "w-4 h-4 rounded border flex items-center justify-center transition-all",
                                    selectedIds.includes(skill.id) ? "bg-primary border-primary" : "border-gray-300",
                                )}
                            >
                                {selectedIds.includes(skill.id) && <Check size={12} className="text-white" />}
                            </div>
                            <span className="text-xs font-medium">{skill.name}</span>
                        </div>
                    ))}
                    {(!skills || skills.length === 0) && (
                        <p className="text-xs text-gray-400 col-span-2">No skills found.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default function BlogLiveEditor({ id, mode }: BlogLiveEditorProps) {
    const router = useRouter();
    const utils = trpc.useUtils();
    const isEditing = mode === "edit" && id;

    const { data: blog, isLoading: isLoadingBlog } = trpc.blogs.getById.useQuery(
        { id: id as string },
        { enabled: !!isEditing },
    );

    const { data: services } = trpc.services.getAll.useQuery();
    const { data: skills } = trpc.skills.getAll.useQuery();

    const [formData, setFormData] = useState({
        title: "",
        shortDescription: "",
        description: "",
        serviceId: "",
        skillIds: [] as string[],
        isVisible: true,
        images: [] as string[],
    });

    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const isInitialized = useRef(false);

    useEffect(() => {
        if (blog && !isInitialized.current) {
            setFormData({
                title: blog.title,
                shortDescription: blog.shortDescription,
                description: blog.description,
                serviceId: blog.serviceId || "",
                skillIds: blog.skills.map((s) => s.id),
                isVisible: blog.isVisible,
                images: blog.images,
            });
            isInitialized.current = true;
        }
    }, [blog]);

    const createMutation = trpc.blogs.create.useMutation({
        onSuccess: () => {
            toast.success("Blog published successfully");
            utils.blogs.getAll.invalidate();
            router.push("/admin/blogs");
        },
        onError: (err) => toast.error(err.message),
    });

    const updateMutation = trpc.blogs.update.useMutation({
        onSuccess: () => {
            toast.success("Blog updated successfully");
            utils.blogs.getAll.invalidate();
            router.push("/admin/blogs");
        },
        onError: (err) => toast.error(err.message),
    });

    const handleSave = () => {
        if (!formData.title.trim()) return toast.error("Title is required");
        if (!formData.shortDescription.trim()) return toast.error("Short description is required");
        if (!formData.description.trim()) return toast.error("Content is required");
        if (formData.images.length === 0) return toast.error("At least one image is required");

        if (isEditing) {
            updateMutation.mutate({ id: id as string, ...formData });
        } else {
            createMutation.mutate(formData);
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        setIsUploading(true);
        try {
            const uploadedUrls: string[] = [];
            for (const file of files) {
                const fd = new FormData();
                fd.append("file", file);
                const res = await fetch("/api/upload", { method: "POST", body: fd });
                if (!res.ok) throw new Error("Upload failed");
                const data = await res.json();
                uploadedUrls.push(data.url);
            }
            setFormData((prev) => ({ ...prev, images: [...prev.images, ...uploadedUrls] }));
            toast.success("Images uploaded");
        } catch {
            toast.error("Upload failed");
        } finally {
            setIsUploading(false);
        }
    };

    const removeImage = (index: number) => {
        setFormData((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }));
    };

    const toggleSkill = (skillId: string) => {
        setFormData((prev) => {
            const isSelected = prev.skillIds.includes(skillId);
            if (isSelected) {
                return { ...prev, skillIds: prev.skillIds.filter((id) => id !== skillId) };
            } else {
                return { ...prev, skillIds: [...prev.skillIds, skillId] };
            }
        });
    };

    if (isLoadingBlog) {
        return (
            <div className="h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white dark:bg-deep-dark pb-32">
            {/* Top Toolbar */}
            <div className="sticky top-0 z-[60] bg-white/80 dark:bg-dark/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 py-3">
                <div className="container mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => router.push("/admin/blogs")}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                        >
                            <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
                        </button>
                        <div className="h-6 w-px bg-gray-200 dark:bg-gray-800" />
                        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                            {isEditing ? "Edit Story" : "New Story"}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setFormData((p) => ({ ...p, isVisible: !p.isVisible }))}
                            className={clsx(
                                "flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all",
                                formData.isVisible
                                    ? "bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400"
                                    : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400",
                            )}
                        >
                            {formData.isVisible ? <Eye size={14} /> : <EyeOff size={14} />}
                            {formData.isVisible ? "Public" : "Private"}
                        </button>

                        <button
                            onClick={handleSave}
                            disabled={createMutation.isPending || updateMutation.isPending}
                            className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-2.5 rounded-full font-bold transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
                        >
                            {createMutation.isPending || updateMutation.isPending ? (
                                <Loader2 size={18} className="animate-spin" />
                            ) : (
                                <Save size={18} />
                            )}
                            {isEditing ? "Update Story" : "Publish Story"}
                        </button>
                    </div>
                </div>
            </div>

            <Container>
                <div className="max-w-4xl mx-auto pt-12">
                    {/* 1. Images Gallery Section */}
                    <div className="mb-16">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {formData.images.map((img, idx) => (
                                <div
                                    key={idx}
                                    className={clsx(
                                        "relative rounded-3xl overflow-hidden group border border-gray-100 dark:border-gray-800 shadow-sm transition-all hover:shadow-xl",
                                        idx === 0 && formData.images.length % 2 !== 0
                                            ? "md:col-span-2 aspect-[21/9]"
                                            : "aspect-video",
                                    )}
                                >
                                    <Image src={img} alt="Blog Image" fill className="object-cover" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => removeImage(idx)}
                                            className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-xl"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>
                                    {idx === 0 && (
                                        <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                                            Cover Image
                                        </span>
                                    )}
                                </div>
                            ))}
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                                className={clsx(
                                    "aspect-video rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center gap-4 text-gray-400 hover:text-primary hover:border-primary transition-all bg-gray-50 dark:bg-dark/20",
                                    formData.images.length === 0 && "md:col-span-2 aspect-[21/9]",
                                )}
                            >
                                {isUploading ? (
                                    <Loader2 className="animate-spin w-10 h-10" />
                                ) : (
                                    <>
                                        <div className="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm group-hover:shadow-md transition-all">
                                            <Plus size={32} />
                                        </div>
                                        <span className="text-sm font-bold uppercase tracking-widest">
                                            Add Story Images
                                        </span>
                                    </>
                                )}
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                        </div>
                    </div>

                    {/* 2. Title Section - Professional Size */}
                    <div className="mb-8">
                        <textarea
                            value={formData.title}
                            onChange={(e) => setFormData((p) => ({ ...p, title: e.target.value }))}
                            placeholder="A catchier title..."
                            className="w-full bg-transparent text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white border-none focus:ring-0 placeholder:text-gray-200 dark:placeholder:text-gray-800 resize-none h-auto overflow-hidden leading-tight p-0"
                            rows={1}
                            onInput={(e) => {
                                const target = e.target as HTMLTextAreaElement;
                                target.style.height = "auto";
                                target.style.height = target.scrollHeight + "px";
                            }}
                        />
                    </div>

                    {/* 3. Category (Service) Section */}
                    <div className="mb-6 flex items-center gap-3">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 dark:text-gray-700">
                            Category /
                        </span>
                        <select
                            value={formData.serviceId}
                            onChange={(e) => setFormData((p) => ({ ...p, serviceId: e.target.value }))}
                            className="bg-transparent text-primary border-none p-0 text-sm font-bold focus:ring-0 cursor-pointer hover:text-primary-dark transition-colors"
                        >
                            <option value="">Select Category</option>
                            {services?.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* 3.5 Skills Section (Optional) */}
                    <div className="mb-12">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-300 dark:text-gray-700 block mb-3">
                            Tech Stack / Skills (Optional)
                        </span>
                        <SkillMultiSelect
                            selectedIds={formData.skillIds}
                            skills={skills}
                            onToggle={toggleSkill}
                        />
                    </div>

                    {/* 4. Short Description Section */}
                    <div className="mb-16 border-l-4 border-primary/20 pl-8">
                        <textarea
                            value={formData.shortDescription}
                            onChange={(e) => setFormData((p) => ({ ...p, shortDescription: e.target.value }))}
                            placeholder="Write a compelling summary for the preview card..."
                            className="w-full bg-transparent text-xl italic text-gray-500 dark:text-gray-400 border-none focus:ring-0 placeholder:text-gray-100 dark:placeholder:text-gray-900 resize-none h-auto overflow-hidden leading-relaxed p-0"
                            rows={1}
                            onInput={(e) => {
                                const target = e.target as HTMLTextAreaElement;
                                target.style.height = "auto";
                                target.style.height = target.scrollHeight + "px";
                            }}
                        />
                    </div>

                    {/* 5. Main Content Section */}
                    <div className="relative">
                        <RichTextEditor
                            content={formData.description}
                            onChange={(val) => setFormData((p) => ({ ...p, description: val }))}
                            borderless={true}
                            placeholder="Start your story..."
                        />
                    </div>
                </div>
            </Container>
        </div>
    );
}
