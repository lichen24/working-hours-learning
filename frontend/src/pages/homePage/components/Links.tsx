import { Box, Link, Text, Image } from "@chakra-ui/react"
import { ArrowRightIcon } from '@chakra-ui/icons';
import { useState } from "react"

type LinksProps = {
    id: string;
    src: string;
    text: string;
    href: string
};

export default function Links({ id, src, text, href }: LinksProps) {

    const [isHovering, setIsHovering] = useState(false);

    function handleMouseEnter() {
        setIsHovering(true);
    }
    function handleMouseLeave() {
        setIsHovering(false);
    }

    return (
        <>
            <Link
                href={href}
                key={id}
                mx='10px'
                flex="1"
                onMouseEnter={() => handleMouseEnter()}
                onMouseLeave={() => handleMouseLeave()}

            >
                <Box
                    position="relative"
                    display="inline-block"
                    width="100%"
                    height="100%"
                    borderColor='firma.main'
                    borderWidth={isHovering ? '4px' : '0px'}
                >
                    <Image
                        src={src}
                        width="100%"
                        height="100%"
                        objectFit="cover"

                    />
                    <Text
                        position="absolute"
                        top="90%"
                        left="50%"
                        transform="translate(-50%, -50%)"
                        color="white"
                        fontSize="lg"
                        fontWeight="bold"
                        transition="opacity 0.3s ease-in-out"
                        whiteSpace='nowrap'
                    >
                        {text} {isHovering && <ArrowRightIcon color='firma.main' />}
                    </Text>
                </Box>
            </Link >
        </>
    )
}