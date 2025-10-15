"use client";

import {
  Select,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from "@/components/ui/select";
import { Editor, OnChange } from "@monaco-editor/react";
import { useState, useEffect } from "react";

const defaultContent = `<html>
  <head>
    <title>HTML Sample</title>
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <style type="text/css">
      h1 {
        color: #cca3a3;
      }
    </style>
    <script type="text/javascript">
      alert("I am a sample... visit devChallengs.io for more projects");
    </script>
  </head>
  <body>
    <h1>Heading No.1</h1>
    <input disabled type="button" value="Click me" />
  </body>
</html>`;



const CodeEditor = () => {
  const [theme, setTheme] = useState<string>("light");
  const [content, setContent] = useState<string>(defaultContent);
  const [language, setLanguage] = useState<string>("html");
  const [fontSize, setFontSize] = useState(18);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setFontSize(14);      // mobile
      else if (window.innerWidth < 1024) setFontSize(18); // tablet
      else setFontSize(22);                              // desktop
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <div className="overflow-hidden rounded-2xl sm:w-[100%] p-2 md:w-[80%] shadow-2xl h-[1200px] relative">
      <Editor
        width="100%"
        height="100%"
        language={language}
        theme={theme}
        value={content}
        onChange={(value) => setContent(value || "")}
        options={{
          scrollBeyondLastLine: false,
          fontSize: fontSize,
          padding: { top: 32, bottom: 32 }, // internal spacing
        }}
        className="monaco-rounded"
      />
      <div className="flex justify-between absolute bottom-2 left-2 right-2 w-full text-3xl z-10 p-8">
        <div className="flex gap-3 items-center">
          <Select onValueChange={(e) => {setLanguage(e);setContent("")}}>
            <SelectTrigger className="w-fit lg:p-6 lg:text-2xl text-sm rounded-4xl bg-gray-300 outline-0 ">
              <SelectValue placeholder={"HTML"} className="lg:text-2xl text-sm " />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel className="lg:text-2xl text-sm">Language</SelectLabel>
                <SelectItem value="html" className="lg:text-xl text-sm">
                  HTML
                </SelectItem>
                <SelectItem value="python" className="lg:text-xl text-sm">
                  Python
                </SelectItem>
                <SelectItem value="javascript" className="lg:text-xl text-sm">
                  JavaScript
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <Select onValueChange={(value) => setTheme(value)}>
            <SelectTrigger className="w-fit lg:p-6 lg:text-2xl text-sm rounded-4xl bg-gray-300 outline-0 ">
              <SelectValue placeholder="Light" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel className="lg:text-2xl text-sm">Theme</SelectLabel>
                <SelectItem value="light" className=" text-sm lg:text-xl">
                  Light
                </SelectItem>
                <SelectItem value="vs-dark" className="text-sm lg:text-xl">
                  Dark
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 flex items-center justify-center gap-3 text-white rounded-full lg:p-8 p-6 lg:h-20 h-6 lg:w-50 w-35 md:text-3xl text-xl">
          <img src="/Share.svg" alt="Share" className="lg:w-10 w-4" />
          Share
        </button>
      </div>
    </div>
  );
};

export default CodeEditor;
