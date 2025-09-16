import type { ReactNode } from "react";

type TProps = {
  title: string;
  children: ReactNode;
};

const Heading = ({ title, children }: TProps) => {
  return (
    <h2 style={{ fontSize: 40, textAlign: "center" }}>
      {children}
      {title}
    </h2>
  );
};

export default Heading;
