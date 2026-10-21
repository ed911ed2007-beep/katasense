import { render,screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe,expect,it } from "vitest";
import { TimelineWorkbench } from "@/components/video/TimelineWorkbench";
describe("TimelineWorkbench",()=>{it("selects a manual marker",async()=>{render(<TimelineWorkbench/>);const marker=screen.getByRole("button",{name:/00:34 動作轉換/});await userEvent.click(marker);expect(marker).toHaveAttribute("aria-pressed","true");expect(screen.getByText("轉向前的預備動作可再收斂。")).toBeInTheDocument()})});
