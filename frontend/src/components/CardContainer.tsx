interface CardContainerProps {
    children: React.ReactNode;
}


export const CardContainer = ({children}: CardContainerProps) => {

    return (
        <div>
            {/* Card content goes here */}
            {children}
        </div>
    );
}