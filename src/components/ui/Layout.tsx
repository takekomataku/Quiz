import type { ReactNode } from "react";

type LayoutProps = {
    header: ReactNode;
    children: ReactNode;
    footer: ReactNode;
};

//childrenはそれ以外の名前ではだめ
export default function Layout({header, children, footer }: LayoutProps){
    return (
        <>
        <header>{header}</header>
        <main>{children}</main>
        <footer>{footer}</footer>
        </>
    );
}