interface PrivacyNoticeProps {
  strong: string;
  body: string;
}

export function PrivacyNotice({ strong, body }: PrivacyNoticeProps) {
  return (
    <section className="privacy-note" aria-label="Privacy reminder">
      <strong>{strong}</strong> {body}
    </section>
  );
}
