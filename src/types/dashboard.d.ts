export interface BlogLiveEditorProps {
    id?: string;
    mode: "create" | "edit";
}




export interface ExtendedUser {
    name?: string | null;
    email?: string | null;
    image?: string | null;
    role?: {
        name: string;
    };
}


export interface ProjectFormProps {
    id?: string;
}

export interface NewClientData {
    name: string;
    company: string;
    email: string;
    phone: string;
    website: string;
}

