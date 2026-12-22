"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Button, Flex, Stack, Text } from "@sanity/ui";
import {
  set,
  useClient,
  type ArrayOfObjectsInputProps,
  type ObjectItem,
} from "sanity";
import { apiVersion } from "../env";

interface GalleryImageItem extends ObjectItem {
  _key: string;
  _type: "image";
  asset: {
    _type: "reference";
    _ref: string;
  };
}

export function BulkGalleryUpload(props: ArrayOfObjectsInputProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const client = useClient({ apiVersion });
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  function handleOpenPicker() {
    if (uploading) return;
    fileInputRef.current?.click();
  }

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setUploading(true);
    setError("");

    try {
      const uploadedItems: GalleryImageItem[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        setProgress(`Nahrávam ${i + 1} / ${files.length}...`);

        const asset = await client.assets.upload("image", file, {
          filename: file.name,
        });

        uploadedItems.push({
          _key: crypto.randomUUID(),
          _type: "image",
          asset: {
            _type: "reference",
            _ref: asset._id,
          },
        });
      }

      const existing = Array.isArray(props.value) ? props.value : [];
      props.onChange(set([...existing, ...uploadedItems]));
      setProgress(`Nahraných ${uploadedItems.length} fotiek.`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Nepodarilo sa nahrať všetky fotografie.",
      );
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <Stack gap={3}>
      <Flex align="center" gap={3} wrap="wrap">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFiles}
          style={{ display: "none" }}
        />
        <Button
          type="button"
          mode="ghost"
          tone="primary"
          disabled={uploading}
          onClick={handleOpenPicker}
          text={uploading ? "Nahrávam..." : "Nahrať viac fotiek naraz"}
        />
        {progress ? (
          <Text size={1} muted>
            {progress}
          </Text>
        ) : null}
      </Flex>

      {error ? (
        <Text size={1} style={{ color: "var(--card-badge-critical-fg-color)" }}>
          {error}
        </Text>
      ) : null}

      {props.renderDefault(props)}
    </Stack>
  );
}
