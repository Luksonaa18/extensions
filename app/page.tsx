"use client";
import { useEffect, useState } from "react";
import logo from "@/public/logo.svg";
import Image from "next/image";
import sun from "@/public/icon-sun.svg";
import moon from "@/public/icon-moon.svg";
import { v4 as uuidv4 } from "uuid";
import { IoClose } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";

export type Props = {
  logo: string;
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}[];

const data: Props = [
  {
    logo: "/logo-devlens.svg",
    name: "DevLens",
    description:
      "Quickly inspect page layouts and visualize element boundaries.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-style-spy.svg",
    name: "StyleSpy",
    description: "Instantly analyze and copy CSS from any webpage element.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-speed-boost.svg",
    name: "SpeedBoost",
    description:
      "Optimizes browser resource usage to accelerate page loading.",
    isActive: false,
    id: uuidv4(),
  },
  {
    logo: "/logo-json-wizard.svg",
    name: "JSONWizard",
    description:
      "Formats, validates, and prettifies JSON responses in-browser.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-tab-master-pro.svg",
    name: "TabMaster Pro",
    description: "Organizes browser tabs into groups and sessions.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-viewport-buddy.svg",
    name: "ViewportBuddy",
    description:
      "Simulates various screen resolutions directly within the browser.",
    isActive: false,
    id: uuidv4(),
  },
  {
    logo: "/logo-markup-notes.svg",
    name: "Markup Notes",
    description:
      "Enables annotation and notes directly onto webpages for collaborative debugging.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-grid-guides.svg",
    name: "GridGuides",
    description:
      "Overlay customizable grids and alignment guides on any webpage.",
    isActive: false,
    id: uuidv4(),
  },
  {
    logo: "/logo-palette-picker.svg",
    name: "Palette Picker",
    description: "Instantly extracts color palettes from any webpage.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-link-checker.svg",
    name: "LinkChecker",
    description: "Scans and highlights broken links on any page.",
    isActive: true,
    id: uuidv4(),
  },
  {
    logo: "/logo-dom-snapshot.svg",
    name: "DOM Snapshot",
    description: "Capture and export DOM structures quickly.",
    isActive: false,
    id: uuidv4(),
  },
  {
    logo: "/logo-console-plus.svg",
    name: "ConsolePlus",
    description:
      "Enhanced developer console with advanced filtering and logging.",
    isActive: true,
    id: uuidv4(),
  },
];

export default function Home() {
  const [extensions, setExtensions] = useState<Props>(data);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newLogo, setNewLogo] = useState("");
  const [plus, setPlus] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    document.body.style.overflow = plus ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [plus]);

  const handleRemove = (id: string) => {
    setExtensions((prev) => prev.filter((ext) => ext.id !== id));
  };

  const handleSections = (section: string) => {
    if (section === "All") {
      setExtensions(data);
    } else if (section === "Active") {
      setExtensions(data.filter((ext) => ext.isActive));
    } else if (section === "Inactive") {
      setExtensions(data.filter((ext) => !ext.isActive));
    }
  };

  const handleAddExtension = () => {
    if (!newName || !newDescription) {
      alert("Please fill in all fields before adding a new extension.");
      return;
    }
    const newExtension = {
      logo: newLogo || "/default-logo.svg",
      name: newName,
      description: newDescription,
      isActive: true,
      id: uuidv4(),
    };
    setExtensions((prev) => [...prev, newExtension]);
    setNewName("");
    setNewDescription("");
    setNewLogo("");
    setPlus(false);
  };

  return (
    <>
      {/* Header */}
      <div className="p-4 flex items-center justify-center">
        <header className="rounded-lg bg-gray-600 dark:bg-gray-800 w-full">
          <nav className="flex flex-row p-3 items-center justify-between">
            <Image src={logo} alt="logo" />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="bg-gray-800 dark:bg-gray-700 p-2 rounded-lg"
              onClick={() => setIsDarkMode(!isDarkMode)}
            >
              {isDarkMode ? (
                <Image src={sun} alt="sun icon" width={24} height={24} />
              ) : (
                <Image src={moon} alt="moon icon" width={24} height={24} />
              )}
            </motion.button>
          </nav>
        </header>
      </div>

      {/* Main */}
      <main className="p-4">
        <div className="w-full flex items-center justify-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Extensions List
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-row items-center gap-4 justify-center mt-4">
          {["All", "Active", "Inactive"].map((filter) => (
            <motion.button
              key={filter}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSections(filter)}
              className={`${
                filter === "All"
                  ? "bg-gray-400 hover:bg-gray-500"
                  : filter === "Active"
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-red-500 hover:bg-red-600"
              } text-white font-bold w-20 rounded-lg p-2 transition`}
            >
              {filter}
            </motion.button>
          ))}
        </div>

        {/* Extensions Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6"
        >
          <AnimatePresence>
            {extensions.map((extension) => (
              <motion.div
                key={extension.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-row items-center gap-4 p-4 rounded-lg shadow-md transition ${
                  extension.isActive
                    ? "bg-gray-100 dark:bg-gray-700"
                    : "bg-gray-200 dark:bg-gray-600"
                }`}
              >
                <img
                  src={extension.logo}
                  alt={`${extension.name} logo`}
                  width={50}
                  height={50}
                  className="rounded-md"
                />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {extension.name}
                  </h2>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    {extension.description}
                  </p>
                </div>
                <div className="flex flex-col items-center gap-4">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={extension.isActive}
                      onChange={() =>
                        setExtensions((prev) =>
                          prev.map((ext) =>
                            ext.id === extension.id
                              ? { ...ext, isActive: !ext.isActive }
                              : ext
                          )
                        )
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 rounded-full dark:bg-gray-500 peer-checked:bg-blue-600 transition-colors"></div>
                    <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
                  </label>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    className="ml-2 text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                    onClick={() => handleRemove(extension.id)}
                  >
                    Remove
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* Plus Button */}
      <div className="fixed bottom-4 right-4 flex flex-col items-center gap-2 justify-center">
        <motion.button
          animate={{ rotate: plus ? 45 : 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setPlus((prev) => !prev)}
          className="bg-green-500 rounded-full w-10 h-10 flex items-center justify-center text-white font-bold text-lg"
        >
          +
        </motion.button>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {plus && (
          <motion.div
            className="flex items-center justify-center bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-lg p-6 shadow-lg h-screen w-full fixed top-0 left-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center justify-center bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md w-full max-w-md relative"
            >
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                Add New Extension
              </h2>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Extension Name"
                className="mt-4 p-2 border border-gray-300 rounded-lg w-full dark:bg-gray-800 dark:text-white"
              />
              <input
                type="text"
                value={newDescription}
                onChange={(e) => setNewDescription(e.target.value)}
                placeholder="Extension Description"
                className="mt-2 p-2 border border-gray-300 rounded-lg w-full dark:bg-gray-800 dark:text-white"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleAddExtension}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-bold w-full rounded-lg p-2 transition"
              >
                Done
              </motion.button>
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="absolute top-2 right-2 cursor-pointer"
                onClick={() => setPlus(false)}
              >
                <IoClose className="text-2xl text-white" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
