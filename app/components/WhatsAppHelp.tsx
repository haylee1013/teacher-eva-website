const whatsappHref =
  "https://wa.me/60187644117?text=Hi%20Eva%2C%20I%20need%20help%20choosing%20the%20right%20learning%20materials.";

export function WhatsAppHelp() {
  return (
    <section
      id="whatsapp-help"
      className="px-5 pt-4 pb-12 text-[#5A2E0E] sm:px-8 lg:px-10"
      style={{ background: "linear-gradient(180deg, #FFF0A6 0%, #FFF0A6 calc(100% - 32px), #FFF9E8 100%)" }}
      aria-labelledby="whatsapp-help-heading"
    >
      <div className="mx-auto max-w-[1180px]">
        <div className="flex min-w-0 flex-col items-center justify-between gap-5 rounded-[1.35rem] border border-[#F6A11A]/55 bg-[#FFF9E8] px-4 py-5 text-center shadow-[0_12px_28px_rgba(90,46,14,0.08)] sm:px-8 md:flex-row md:text-left">
          <div className="relative min-w-0">
            <span
              aria-hidden="true"
              className="absolute -left-4 -top-2 hidden h-3 w-3 rounded-full bg-[#F6A11A] sm:block"
            />
            <h2
              id="whatsapp-help-heading"
              className="text-xl font-black leading-tight sm:text-2xl"
            >
              Need help choosing the right learning materials?
            </h2>
            <p className="mt-2 text-sm font-semibold leading-6 text-[#5A2E0E]/78 sm:text-base">
              Chat with Eva and find the best materials for your child.
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 max-w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-base font-black text-white shadow-[0_4px_0_rgba(90,46,14,0.1)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2BC22] sm:px-6"
            aria-label="Chat with Eva on WhatsApp"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-5 w-5 fill-current"
            >
              <path d="M12.04 2a9.86 9.86 0 0 0-8.52 14.8L2.2 21.72l5.04-1.32A9.86 9.86 0 1 0 12.04 2Zm0 1.75a8.12 8.12 0 1 1-4.1 15.13l-.35-.2-2.84.74.76-2.77-.23-.37a8.12 8.12 0 0 1 6.76-12.53Zm-3.43 3.9c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.66 2.66 4.1 3.62 2.03.8 2.44.64 2.88.6.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.42-1.34-1.66-.14-.24-.02-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.41-.54-.42h-.46Z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
