import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import BlogImage from "./BlogImage";

describe("BlogImage", () => {
  it("renders the image with the given src and alt", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="A test image" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "https://example.com/photo.jpg");
    expect(img).toHaveAttribute("alt", "A test image");
  });

  it("shows the filename extracted from the src URL", () => {
    render(<BlogImage src="https://example.com/fft-output.png" alt="FFT" />);
    expect(screen.getByText("// fft-output.png")).toBeInTheDocument();
  });

  it("shows the alt text as a caption", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="My caption" />);
    expect(screen.getByText("My caption")).toBeInTheDocument();
  });

  it("renders without crashing when src is undefined", () => {
    render(<BlogImage alt="no src" />);
    expect(screen.getByText("// image")).toBeInTheDocument();
  });

  it("defaults to w-full with no alignment when no modifiers specified", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="No size" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("w-full");
    expect(img).not.toHaveClass("mx-auto");
  });

  it("applies sm size class from alt pipe syntax", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="My caption|sm" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("max-w-xs");
    expect(img).toHaveAttribute("alt", "My caption");
    expect(screen.getByText("My caption")).toBeInTheDocument();
  });

  it("applies md size class from alt pipe syntax", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|md" />);
    expect(screen.getByRole("img")).toHaveClass("max-w-md");
  });

  it("applies lg size class from alt pipe syntax", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|lg" />);
    expect(screen.getByRole("img")).toHaveClass("max-w-lg");
  });

  it("applies center alignment class", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|center" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("mx-auto");
    expect(img).toHaveAttribute("alt", "Caption");
  });

  it("applies right alignment class", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|right" />);
    expect(screen.getByRole("img")).toHaveClass("ml-auto");
  });

  it("combines size and alignment — order independent", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|sm|center" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("max-w-xs");
    expect(img).toHaveClass("mx-auto");
    expect(img).toHaveAttribute("alt", "Caption");
  });

  it("combines size and alignment when order is reversed", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|center|lg" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("max-w-lg");
    expect(img).toHaveClass("mx-auto");
  });

  it("treats unknown modifier as regular alt text with default styles", () => {
    render(<BlogImage src="https://example.com/photo.jpg" alt="Caption|huge" />);
    const img = screen.getByRole("img");
    expect(img).toHaveClass("w-full");
    expect(img).toHaveAttribute("alt", "Caption");
  });
});
