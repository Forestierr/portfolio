export interface ProjectTranslation {
	title?: string;
	description?: string;
	content?: string;
	tags?: string[];
}

export interface Project {
	id: string;
	title: string;
	description: string;
	content?: string;
	image?: string;
	tags: string[];
	link: string;
	repo?: string;
	blogSlug?: string;
	date: string;
	featured?: boolean;
	isDraft?: boolean;
	translations?: {
		en?: ProjectTranslation;
		fr?: ProjectTranslation;
	};
}

export interface BlogPostTranslation {
	title?: string;
	summary?: string;
	content?: string;
	tags?: string[];
}

export interface BlogPost {
	id: string;
	slug: string;
	title: string;
	summary: string;
	content: string;
	tags?: string[];
	projectId?: string;
	repo?: string;
	liveUrl?: string;
	date: string;
	readTime: string;
	isDraft?: boolean;
	translations?: {
		en?: BlogPostTranslation;
		fr?: BlogPostTranslation;
	};
}

export interface ApiResponse<T> {
	data: T | null;
	loading: boolean;
	error: string | null;
}
