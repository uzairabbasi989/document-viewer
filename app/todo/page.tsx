"use client";

import React, { use, useState } from "react";

const TodoPage = () => {
  const [item, setItem] = useState<string[]>([]);
  const [ivalue, setivalue] = useState("");
  const [oncvalue, setoncvalue] = useState("");

  function deleteButton(text: string) {
    setItem((prevItem) => prevItem.filter((item) => item !== text));
  }

  function editButton(text: string) {
    deleteButton(text);
    setivalue(text);
    setoncvalue(text);
  }

  function add(text: string) {
    if (text.trim() === "") return;
    setItem([...item, text]);
  }

  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "1%" }}>
          <h1 style={{ color: "green", fontSize: "35px" }}>Geeksforgeeks</h1>
        </div>

        <div
          style={{
            textAlign: "center",
            fontSize: "25px",
            marginBottom: "2%",
            flexBasis: "100%",
          }}
        >
          <h2 style={{ color: "greenyellow" }}>Todolist</h2>
        </div>
        <div style={{ textAlign: "center", marginBottom: "2%" }}>
          <input
            type="text"
            style={{
              backgroundColor: "#f0f0f0",
              borderRadius: "5px",
              padding: "5px",
              border: "1",
            }}
            value={ivalue}
            onChange={(event) => {
              setoncvalue(event.target.value);
              setivalue(event.target.value);
            }}
          ></input>
          <button
            style={{
              backgroundColor: "lightblue",
              width: "60px",
              height: "30px",
              borderRadius: "5px",
              padding: "5px",
            }}
            onClick={() => {
              add(oncvalue);
              setivalue("");
              setoncvalue("");
            }}
          >
            ADD
          </button>
        </div>
        <div
          style={{
            backgroundColor: "#e0e0e0",

            borderRadius: "5px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {(() => {
            let i = 0;
            let elements = [];

            while (i < item.length) {
              const currentIndex = i;

              elements.push(
                <div
                  key={currentIndex}
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  {" "}
                  <div style={{ padding: "5px", fontSize: "20px" }}>
                    {item[currentIndex]}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "right",
                      gap: "5px",
                    }}
                  >
                    <div>
                      <button
                        style={{
                          backgroundColor: "tomato",
                          borderRadius: "5px",
                          flexShrink: 1,
                          padding: "5px 10px",
                        }}
                        onClick={() => deleteButton(item[currentIndex])}
                      >
                        Delete
                      </button>
                    </div>
                    <div>
                      <button
                        style={{
                          backgroundColor: "aquamarine",
                          borderRadius: "5px",
                          flexShrink: 1,
                          padding: "5px 10px",
                          alignSelf: "flex-end",
                        }}
                        onClick={() => editButton(item[currentIndex])}
                      >
                        Edit
                      </button>
                    </div>
                  </div>
                </div>
              );

              i++;
            }
            if (item.length !== 0) {
              return elements;
            }
          })()}
        </div>
      </div>
    </>
  );
};

export default TodoPage;
