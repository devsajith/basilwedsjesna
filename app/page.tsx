import { invitationConfig } from "@/config/invitation";
import { CountdownSection } from "@/components/CountdownSection";
import { EventDetailsSection } from "@/components/EventDetailsSection";
import { HeroSection } from "@/components/HeroSection";
import { InvitationExperience } from "@/components/InvitationExperience";
import { InvitationMessageSection } from "@/components/InvitationMessageSection";
import { PhotoGallery } from "@/components/PhotoGallery";

export default function Home() {
  return (
    <InvitationExperience config={invitationConfig}>
      <HeroSection config={invitationConfig} />
      <InvitationMessageSection config={invitationConfig} />
      <CountdownSection
        isoDateTime={invitationConfig.event.isoDateTime}
        displayDate={invitationConfig.event.displayDate}
      />
      <PhotoGallery photos={invitationConfig.gallery} />
      <EventDetailsSection config={invitationConfig} />
    </InvitationExperience>
  );
}
