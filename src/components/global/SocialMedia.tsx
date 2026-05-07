"use client";
import Link from "next/link";
import Container from "./container";
import { Github, Linkedin, Youtube } from "../icons";

export default function SocialMedia() {
  return (
    <Container>
      <div className="flex items-center flex-col justify-center gap-5 py-9 md:py-16">
        <h5 className="text-sm">Connect with me on social media:</h5>
        <div className="flex items-center justify-center gap-5">
          <Link href="https://facebook.com">
            <Linkedin />
          </Link>
          <Link href="https://facebook.com">
            <Youtube />
          </Link>
          <Link href="https://facebook.com">
            <Github />
          </Link>
        </div>
      </div>
    </Container>
  );
}
