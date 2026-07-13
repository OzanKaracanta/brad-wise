"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { ContactForm } from "@/components/shared/contact-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ContactModalContextValue = {
  openContactModal: () => void;
  closeContactModal: () => void;
};

const ContactModalContext = createContext<ContactModalContextValue | null>(
  null
);

export function useContactModal() {
  const context = useContext(ContactModalContext);
  if (!context) {
    throw new Error("useContactModal must be used within ContactModalProvider");
  }
  return context;
}

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openContactModal = useCallback(() => setOpen(true), []);
  const closeContactModal = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openContactModal, closeContactModal }),
    [openContactModal, closeContactModal]
  );

  return (
    <ContactModalContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[min(90dvh,720px)] overflow-y-auto p-6 md:p-8 sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Work with Brad</DialogTitle>
            <DialogDescription>
              Share a bit about your dealership, team, or goals — Brad&apos;s
              team will follow up to start the conversation.
            </DialogDescription>
          </DialogHeader>
          <ContactForm idPrefix="contact-modal" className="pt-2" />
        </DialogContent>
      </Dialog>
    </ContactModalContext.Provider>
  );
}
