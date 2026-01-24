import { Mail } from "lucide-react";

const BtnContact = () => {
  const email = "desireshanara12@gmail.com";
  const subject = "Contact via votre portfolio";
  const body =
    "Bonjour Ange Désiré,%0D%0A%0D%0AJe vous écris depuis votre portfolio en ligne.%0D%0A%0D%0AMerci de me recontacter dès que possible.%0D%0A%0D%0A – Ce message a été envoyé automatiquement depuis le site.";

  const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
    subject,
  )}&body=${body}`;

  return (
    <a
      href={mailtoLink}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-accent text-white flex items-center gap-2 p-4 md:w-fit transition-all duration-300 hover:scale-105"
    >
      <Mail className="w-5 h-5" />
      Contactez-moi
    </a>
  );
};

export default BtnContact;
