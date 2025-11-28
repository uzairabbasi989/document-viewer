import React from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const DocPage = () => {
  return (
    <div>
      <div style={{ padding: "15px" }}>
        <div style={{ marginBottom: "10px" }}>
          <Input type="text" placeholder="Search Document..." />
        </div>
        <h1>Document List</h1>
        <div>
          {(() => {
            let elements = [];
            elements.push(
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Created Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>{/*id*/}</TableCell>
                    <TableCell>{/*name*/}</TableCell>
                    <TableCell>{/*createdDate*/}</TableCell>
                    <TableCell>{/*Action*/}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default DocPage;
