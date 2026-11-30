import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import { fetchPublishedPortfolioItems } from "@/lib/contentApi";
import { getPortfolioIndustries } from "@/lib/portfolioIndustries";
import type { PortfolioItem } from "@/lib/portfolioStore";
import Portfolio from "@/pages/Portfolio";

vi.mock("@/lib/contentApi", () => ({ fetchPublishedPortfolioItems: vi.fn() }));
vi.mock("framer-motion", async (importOriginal) => ({
  ...await importOriginal<typeof import("framer-motion")>(),
  useInView: () => true,
}));

const project = (title: string, liveUrl = "", tags: string[] = []): PortfolioItem => ({
  id: title,
  title,
  client: title,
  desc: "Project description",
  tags,
  stat: "Project result",
  imageUrl: "/placeholder.svg",
  liveUrl,
  createdAt: 0,
});

it("filters published work by industry, including projects that belong to several industries", async () => {
  vi.mocked(fetchPublishedPortfolioItems).mockResolvedValue([
    project("Rushivan Aagro", "https://www.rushivanagro.com/"),
    project("New project", "", ["Healthcare Website"]),
    project("Generic project", "", ["Web Development", "SEO"]),
  ]);

  render(<MemoryRouter><Portfolio /></MemoryRouter>);
  const all = await screen.findByRole("button", { name: "All Projects" });
  expect(all).toHaveAttribute("aria-pressed", "true");
  expect(screen.getAllByRole("article")).toHaveLength(3);
  expect(screen.queryByRole("button", { name: "Jewellery" })).toBeNull();

  for (const [industry, title] of [
    ["Agriculture", "Rushivan Aagro"],
    ["Tours, Travel & Stays", "Rushivan Aagro"],
    ["Healthcare", "New project"],
    ["Other", "Generic project"],
  ]) {
    const filter = screen.getByRole("button", { name: industry });
    fireEvent.click(filter);
    expect(filter).toHaveAttribute("aria-pressed", "true");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
  }

  fireEvent.click(all);
  expect(screen.getAllByRole("article")).toHaveLength(3);
});

it.each([
  ["sgagroup.co.in", "Manufacturing"],
  ["yashpoles.in", "Manufacturing"],
  ["laxmisagar.in", "Manufacturing"],
  ["transvoltengg.com", "Manufacturing"],
  ["rbibelting.com", "Industrial Equipment & Supplies"],
  ["yogeshsupplies.com", "Industrial Equipment & Supplies"],
  ["vighnahartaextrusion.com", "Industrial Equipment & Supplies"],
  ["reasonabletools.com", "Industrial Equipment & Supplies"],
  ["zestek.in", "Engineering & Automation"],
  ["rohinienterprises.co.in", "HVAC & Refrigeration"],
  ["rockals.in", "Mining & Geology"],
  ["sandis.com", "Tours, Travel & Stays"],
  ["sesd.in", "Education & Training"],
])("classifies %s by the client’s business even when the project metadata is generic or misleading", (domain, industry) => {
  const item = project("Industrial Website", `https://www.${domain}/`, ["Manufacturing Industry", "Engineering Website"]);
  expect(getPortfolioIndustries(item)).toEqual([industry]);
});

it("classifies an unlisted equipment supplier from specific business tags", () => {
  const item = project("Industrial Website", "", ["Industrial Tools Supplier", "Manufacturing Sector"]);
  expect(getPortfolioIndustries(item)).toEqual(["Industrial Equipment & Supplies"]);
});
