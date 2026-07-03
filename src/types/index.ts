export type NavLink = {
  href: string;
  label: string;
};

export type ContentCardProps = {
  title: string;
  description?: string;
  category?: string;
  meta?: string;
  href?: string;
  image?: string;
  imageAlt?: string;
  variant?: "default" | "featured" | "horizontal";
};
