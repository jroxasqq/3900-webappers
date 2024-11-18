import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import TutorialCard from "@/src/components/tutorialcard/TutorialCard";
import dayjs from "dayjs";

jest.mock("next/navigation", () => ({
  useRouter() {
    return {
      push: jest.fn(() => Promise.resolve(true)),
    };
  },
  usePathname: () => "localhost:3000/educator/classroom/1",
}));

describe("TutorialCard", () => {
  it("Display tutorial information", async () => {
    render(
      <TutorialCard
        tutorial={{
          tutorial_id: "1",
          title: "Introductory Chemistry",
          status: "open",
          submissions: [],
          progress_state: "in_progress",
          colour: "#ffaa11",
          deadline: dayjs(0),
          release_date: dayjs(0),
          visibility: "educators only",
          has_opened: dayjs(0),
        }}
        totalStudents={20}
      />
    );

    expect(screen.getByText("Introductory Chemistry")).toBeInTheDocument();
    expect(screen.getByText("Open, no deadline")).toBeInTheDocument();
  });
});
