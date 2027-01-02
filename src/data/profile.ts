export type LinkItem = {
  id: string;
  label: string;
  url: string;
};

export const profile = {
  name: "김개발",
  bio: "풀스택 개발자 | 요즘에는 AI 개발에 관심이 많아요",
  avatarUrl: "/avatar-placeholder.svg",
};

export const links: LinkItem[] = [
  { id: "github", label: "Github", url: "https://github.com" },
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com" },
  { id: "blog", label: "Blog", url: "https://example.com/blog" },
];
