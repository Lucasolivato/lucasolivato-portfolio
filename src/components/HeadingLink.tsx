"use client";

import React from "react";
import { IconButton, useToast } from "@/once-ui/components";

import styles from "@/components/HeadingLink.module.scss";

interface HeadingLinkProps {
  id: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const HeadingLink: React.FC<HeadingLinkProps> = ({ id, level, children, style }) => {
  const { addToast } = useToast();

  const copyURL = (headingId: string): void => {
    const url = `${window.location.origin}${window.location.pathname}#${headingId}`;
    navigator.clipboard.writeText(url).then(
      () => {
        addToast({
          variant: "success",
          message: "Link copiado.",
        });
      },
      () => {
        addToast({
          variant: "danger",
          message: "Não foi possível copiar o link.",
        });
      },
    );
  };

  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 8, ...style }}
      className={styles.control}
    >
      <Tag className={styles.text} id={id}>
        {children}
      </Tag>
      <IconButton
        className={styles.visibility}
        size="s"
        icon="openLink"
        variant="ghost"
        tooltip="Copiar link"
        tooltipPosition="right"
        aria-label="Copiar link"
        type="button"
        onClick={() => copyURL(id)}
      />
    </div>
  );
};
