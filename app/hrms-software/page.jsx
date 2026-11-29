import { redirect } from "next/navigation";

export const metadata = {
  alternates: {
    canonical: "https://webfloratechnologies.com/hrms-software-in-patna",
  },
};

export default function HrmsSoftwareRedirectPage() {
  redirect("/hrms-software-in-patna");
}
