const Footer = () => {
  return (
    <div className="w-full p-10">
      <p className="text-center text-muted-foreground">
        &copy; {new Date().getFullYear()} المجمع الممتاز لصناعة الأكواب الورقية.
        جميع الحقوق محفوظة.
      </p>
    </div>
  );
};

export default Footer;
