import React from "react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
const UploadPage = () => {
  const [name, setname] = useState("");
  const [desc, setdesc] = useState("");
  const [file, setfile] = useState<File | null>(null);

  return (
    <>
      <div style={{ padding: "15px" }}>
        <div>
          <Label
            htmlFor="DocumentName"
            style={{ display: "block", marginBottom: "10px" }}
          >
            Document Name
          </Label>
          <Input
            style={{ display: "block", marginBottom: "30px" }}
            type="text"
            placeholder="Document Name"
            onChange={(e) => setname(e.target.value)}
          />
        </div>
        <div>
          <Label
            htmlFor="Description"
            style={{ display: "block", marginBottom: "10px" }}
          >
            Description
          </Label>
          <Textarea
            style={{ display: "block", marginBottom: "30px" }}
            placeholder="Description"
            onChange={(e) => setdesc(e.target.value)}
          />
        </div>
        <div>
          <Label
            htmlFor="selectdoc"
            style={{ display: "block", marginBottom: "10px" }}
          >
            Select Document
          </Label>

          <Input
            style={{ display: "block", marginBottom: "30px" }}
            type="file"
            onChange={(e) => setfile(e.target.files?.[0] || null)}
          />
        </div>
        <div>
          <Button variant="outline" onClick={() => senddata}>
            Add Document
          </Button>
        </div>
      </div>
    </>
  );
};

export default UploadPage;
