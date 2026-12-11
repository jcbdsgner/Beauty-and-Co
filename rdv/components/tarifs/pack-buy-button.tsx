"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PaymentMethodDialog } from "@/components/booking/payment-method-dialog";
import { PackPurchasedDialog } from "@/components/tarifs/pack-purchased-dialog";
import { formatPrice } from "@/lib/booking/format";
import { getPackPrice, type Pack } from "@/lib/data/packs";
import { addPackPurchase } from "@/lib/packs/persistence";
import { externalServices } from "@/lib/data/external-services";

const giftCardHref = externalServices.find((service) => service.key === "carte-cadeau")!.href;

/** Entrée directe dans le parcours « Offrir » du site carte cadeau, Pack et montant déjà choisis. */
function giftPackHref(pack: Pack): string {
  const url = new URL("mode-de-livraison", giftCardHref);
  url.searchParams.set("type", "pack");
  url.searchParams.set("amount", String(getPackPrice(pack)));
  url.searchParams.set("pack", pack.giftCardSlug);
  return url.toString();
}

/** Buying a Pack here — outside the booking flow — is paid immediately to register it, unlike
 *  choosing one mid-booking (paid together with that booking's confirmation instead). Offering
 *  it to someone else happens on the gift card site (see lib/data/external-services.ts). */
export function PackBuyButton({ pack }: { pack: Pack }) {
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [purchasedOpen, setPurchasedOpen] = useState(false);
  const price = getPackPrice(pack);

  const handleSelect = () => {
    addPackPurchase({
      id: crypto.randomUUID(),
      packId: pack.id,
      purchasedAt: new Date().toISOString(),
      redeemedPrestationIds: [],
    });
    setPaymentOpen(false);
    setPurchasedOpen(true);
  };

  return (
    <>
      <div className="flex w-full flex-col gap-2">
        <Button onClick={() => setPaymentOpen(true)} className="w-full py-2 text-[15px]">
          Acheter pour moi
        </Button>
        <Button
          href={giftPackHref(pack)}
          external
          variant="outline"
          className="w-full justify-center border-transparent bg-transparent py-2 text-[14px] text-[var(--color-gray-500)] shadow-none hover:bg-[#f5f5f5] hover:text-[var(--color-gray-700)]"
        >
          Offrir à quelqu&apos;un
        </Button>
      </div>

      <PaymentMethodDialog
        open={paymentOpen}
        amountLabel={formatPrice(price)}
        description={`Réglez le pack ${pack.label} (${formatPrice(price)}) pour l'ajouter à votre compte — vous le gardez et l'utilisez quand vous le souhaitez, lors d'un prochain rendez-vous.`}
        onClose={() => setPaymentOpen(false)}
        onSelect={handleSelect}
      />
      <PackPurchasedDialog open={purchasedOpen} packLabel={pack.label} onClose={() => setPurchasedOpen(false)} />
    </>
  );
}
