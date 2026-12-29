"use client";

import * as React from "react";
import { BookHowardDialog } from "@/components/layout/book-howard-dialog";
import type { BookingInquiryType } from "@/lib/booking";

type BookHowardContextValue = {
  open: boolean;
  openBooking: (options?: { inquiryType?: BookingInquiryType }) => void;
  closeBooking: () => void;
};

const BookHowardContext = React.createContext<BookHowardContextValue | null>(null);

export function BookHowardProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const [defaultInquiry, setDefaultInquiry] = React.useState<BookingInquiryType | undefined>();

  const openBooking = React.useCallback((options?: { inquiryType?: BookingInquiryType }) => {
    setDefaultInquiry(options?.inquiryType);
    setOpen(true);
  }, []);

  const closeBooking = React.useCallback(() => {
    setOpen(false);
  }, []);

  const value = React.useMemo(
    () => ({ open, openBooking, closeBooking }),
    [open, openBooking, closeBooking],
  );

  return (
    <BookHowardContext.Provider value={value}>
      {children}
      <BookHowardDialog
        open={open}
        onOpenChange={setOpen}
        defaultInquiryType={defaultInquiry}
        onClosed={() => setDefaultInquiry(undefined)}
      />
    </BookHowardContext.Provider>
  );
}

export function useBookHoward() {
  const ctx = React.useContext(BookHowardContext);
  if (!ctx) {
    throw new Error("useBookHoward must be used within BookHowardProvider");
  }
  return ctx;
}