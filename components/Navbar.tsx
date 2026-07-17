"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { authService } from "@/services/auth.service";
import AccountSidebar from "@/components/AccountSidebar";
import {
  BookOpen,
  LayoutDashboard,
  Layers,
  UsersRound,
  Library,
  LogIn,
  LogOut,
  Menu,
  X,
  UserPlus,
  Home,
  ShieldCheck,
  ClipboardList,
    UserRound,
ChevronRight,
} from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const checkAuth = () => {
    if (typeof window === "undefined") return;

    const token = localStorage.getItem("accessToken");
    const storedRole = localStorage.getItem("role");

    setIsLoggedIn(Boolean(token));
    setRole(storedRole || "");
  };

  useEffect(() => {
    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("authChanged", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("authChanged", checkAuth);
    };
  }, []);

  useEffect(() => {
    checkAuth();
    setIsOpen(false);
  }, [pathname]);

  // const handleLogout = () => {
  //   localStorage.clear();
  //   setIsLoggedIn(false);
  //   setRole("");
  //   setIsOpen(false);

  //   window.dispatchEvent(new Event("authChanged"));
  //   router.push("/login");
  // };

  const handleLogout = async () => {
  try {
    await authService.revokeToken();
  } catch (err) {
    console.log("REVOKE TOKEN ERROR:", err);
  }

  try {
    await authService.logout();
  } catch (err) {
    console.log("LOGOUT ERROR:", err);
  }

  localStorage.clear();

  setIsLoggedIn(false);
  setRole("");
  setIsOpen(false);

  window.dispatchEvent(new Event("authChanged"));
  router.push("/login");
};

  // const navLinks = [
  //   {
  //     label: "Home",
  //     href: "/",
  //     icon: Home,
  //     show: true,
  //   },
  //   {
  //     label: "Dashboard",
  //     href: "/dashboard",
  //     icon: LayoutDashboard,
  //     show: isLoggedIn,
  //   },
  //   {
  //     label: "Categories",
  //     href: "/dashboard/categories",
  //     icon: Layers,
  //     show: isLoggedIn,
  //   },
  //   {
  //     label: "Authors",
  //     href: "/dashboard/authors",
  //     icon: UsersRound,
  //     show: isLoggedIn,
  //   },
  //   {
  //     label: "Books",
  //     href: "/dashboard/books",
  //     icon: Library,
  //     show: isLoggedIn,
  //   },
  // ];


const navLinks = [
  {
    label: "Home",
    href: "/",
    icon: Home,
    show: true,
  },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    show: isLoggedIn,
  },
  {
    label: "Categories",
    href: "/dashboard/categories",
    icon: Layers,
    show: isLoggedIn,
  },
  {
    label: "Authors",
    href: "/dashboard/authors",
    icon: UsersRound,
    show: isLoggedIn,
  },
  {
    label: "Books",
    href: "/dashboard/books",
    icon: Library,
    show: isLoggedIn,
  },
  {
  label: "Accounts",
  href: "/dashboard/accounts",
  icon: UsersRound,
  show: isLoggedIn && role === "Admin",
},
  {
    label: "Borrow Records",
    href: "/dashboard/borrow-books",
    icon: ClipboardList,
    show: isLoggedIn && role === "Admin",
  },
  {
    label: "My Borrows",
    href: "/dashboard/my-borrows",
    icon: ClipboardList,
    show: isLoggedIn && role !== "Admin",
  },
];



  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[2rem] border border-[#10231f]/10 bg-[#f7efe2]/85 px-5 py-3 shadow-2xl shadow-[#10231f]/10 backdrop-blur-xl">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/20 transition group-hover:rotate-[-6deg] group-hover:bg-[#c89b5b]">
            <BookOpen size={25} />
          </div>

          <div>
            <h1 className="text-xl font-black leading-none tracking-tight text-[#10231f] md:text-2xl">
              Library System
            </h1>

            <p className="mt-1 text-xs font-semibold text-[#68756d] md:text-sm">
              Management Dashboard
            </p>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 xl:flex">
          {navLinks
            .filter((link) => link.show)
            .map((link) => {
              const Icon = link.icon;
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-2 rounded-2xl px-3.5 py-2 text-sm font-black transition ${
                    isActive
                      ? "bg-[#10231f] text-[#f7efe2] shadow-lg shadow-[#10231f]/15"
                      : "text-[#10231f]/75 hover:bg-white/70 hover:text-[#10231f]"
                  }`}
                >
                  <Icon size={17} />
                  {link.label}
                </Link>
              );
            })}
        </div>

        {/* Desktop Auth */}
        <div className="hidden items-center gap-2 xl:flex">
          {/* {isLoggedIn && (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-[#c89b5b]/30 bg-white/60 px-4 py-2 text-sm font-black text-[#3a2a1d] shadow-sm">
              <ShieldCheck size={17} className="text-[#c89b5b]" />
              <span>Role:</span>
              <span className="text-[#10231f]">{role || "User"}</span>
            </div>
          )} */}
      {/* {isLoggedIn && (
  <button
    type="button"
    onClick={() => setIsAccountOpen(true)}
    className="group inline-flex items-center gap-3 rounded-2xl border border-[#10231f]/10 bg-white/70 px-3 py-2 text-sm font-black text-[#10231f] shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-lg hover:shadow-[#10231f]/10"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2] shadow-md shadow-[#10231f]/20 transition group-hover:bg-[#c89b5b]">
      <UserRound size={20} />
    </div>

    <div className="hidden text-left 2xl:block">
      <p className="leading-none">Account</p>
      <p className="mt-1 text-xs font-bold text-[#68756d]">
        {role || "User"} Profile
      </p>
    </div>

    <ChevronRight
      size={16}
      className="text-[#68756d] transition group-hover:translate-x-0.5 group-hover:text-[#10231f]"
    />
  </button>
)} */}

          
          {isLoggedIn && (
  <button
    type="button"
    onClick={() => setIsAccountOpen(true)}
    title="My Account"
    className="group flex h-12 w-12 items-center justify-center rounded-2xl bg-white/75 text-[#10231f] shadow-sm ring-1 ring-[#10231f]/10 transition hover:-translate-y-0.5 hover:bg-[#10231f] hover:text-[#f7efe2] hover:shadow-lg hover:shadow-[#10231f]/15"
  >
    <UserRound size={22} />
  </button>
)}


          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#10231f]/10 bg-white/70 px-4 py-2.5 text-sm font-black text-[#10231f] shadow-sm transition hover:-translate-y-0.5 hover:bg-white"
              >
                <LogIn size={17} />
                Login
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#c89b5b] px-4 py-2.5 text-sm font-black text-white shadow-lg shadow-[#c89b5b]/20 transition hover:-translate-y-0.5 hover:bg-[#b88746]"
              >
                <UserPlus size={17} />
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-2.5 text-sm font-black text-red-600 transition hover:-translate-y-0.5 hover:bg-red-100"
            >
              <LogOut size={17} />
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/80 text-[#10231f] shadow-sm ring-1 ring-[#10231f]/10 xl:hidden"
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mx-auto mt-3 max-w-7xl rounded-[1.5rem] border border-[#10231f]/10 bg-[#f7efe2]/95 p-4 shadow-2xl shadow-[#10231f]/10 backdrop-blur-xl xl:hidden">
          <div className="flex flex-col gap-2">
            {navLinks
              .filter((link) => link.show)
              .map((link) => {
                const Icon = link.icon;
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-black transition ${
                      isActive
                        ? "bg-[#10231f] text-[#f7efe2]"
                        : "bg-white/65 text-[#10231f] hover:bg-white"
                    }`}
                  >
                    <Icon size={19} />
                    {link.label}
                  </Link>
                );
              })}

            <div className="mt-3 border-t border-[#10231f]/10 pt-3">
              {isLoggedIn && (
  <>
    <div className="mb-3 flex items-center gap-2 rounded-2xl border border-[#c89b5b]/30 bg-white/65 px-4 py-3 text-sm font-black text-[#3a2a1d]">
      <ShieldCheck size={18} className="text-[#c89b5b]" />
      Role:{" "}
      <span className="text-[#10231f]">{role || "User"}</span>
    </div>

    <button
      type="button"
      onClick={() => {
        setIsAccountOpen(true);
        setIsOpen(false);
      }}
      className="mb-3 flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-black text-[#10231f]"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10231f] text-[#f7efe2]">
          <UserRound size={20} />
        </span>

        <span className="text-left">
          <span className="block">My Account</span>
          <span className="block text-xs text-[#68756d]">
            {role || "User"} Profile
          </span>
        </span>
      </span>

      <ChevronRight size={18} className="text-[#68756d]" />
    </button>
  </>
)}

              {!isLoggedIn ? (
                <div className="grid gap-2">
                  <Link
                    href="/login"
                    className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-black text-[#10231f]"
                  >
                    <LogIn size={19} />
                    Login
                  </Link>

                  <Link
                    href="/register"
                    className="flex items-center gap-3 rounded-2xl bg-[#c89b5b] px-4 py-3 text-sm font-black text-white"
                  >
                    <UserPlus size={19} />
                    Register
                  </Link>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 rounded-2xl bg-red-50 px-4 py-3 text-sm font-black text-red-600"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    <AccountSidebar
  isOpen={isAccountOpen}
  onClose={() => setIsAccountOpen(false)}
/>
    </header>
  );
}