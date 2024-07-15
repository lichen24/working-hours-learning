import { useEffect, useState } from 'react';
import { Box, Text, Button, Heading, Link } from "@chakra-ui/react";
import homePage from '../../../assets/homePage.png';
import media from '../../../assets/media.png';
import game from '../../../assets/game.png';

const slides = [
    {
        bgImage: homePage,
        title: 'Welcome To Project Gate!',
        description: "This website's goal is to make a common platform for project seekers and project owners.",
        href: '/projects'
    },
    {
        bgImage: media,
        title: 'Welcome To Social Media & Events!',
        description: "This website's goal is to make a common platform for project seekers and project owners.",
        href: '/events'
    },
    {
        bgImage: game,
        title: 'Welcome To Games!',
        description: "This website's goal is to make a common platform for project seekers and project owners.",
        href: '/projects'

    }
];

export default function ImageCarousel() {

    const [currentSlide, setCurrentSlide] = useState(0);

    const handleSlideChange = (index: number) => {
        setCurrentSlide(index);
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((currentSlide + 1) % slides.length);
        }, 5500);

        return () => clearInterval(timer)
    }, [currentSlide])

    return (
        <Box
            position="relative"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            height="100vh"
            width='100%'
            bgColor='black'
            minWidth='320px'
            p={8}
            bgSize="cover"
            bgPosition="right"
            overflow='hidden'
            style={{
                backgroundImage: `linear-gradient(to right, black 30%, transparent 50%), url(${slides[currentSlide].bgImage})`,
            }}

        >
            <Box ml='6em'
            >
                <Heading fontSize='50px' mb={4} color="white" >
                    {slides[currentSlide].title}
                </Heading>
                <Text fontSize='15px' mb={6} color="firma.shade" maxW="md">
                    {slides[currentSlide].description}
                </Text>
                <Link href={slides[currentSlide].href}>
                    <Button
                        w="200px"
                        h="50px"
                        fontSize='16px'

                    >
                        Learn more
                    </Button>
                </Link>
            </Box>

            <Box
                display='flex'
                flexDirection="column"
                alignItems="center"
                position="absolute"
                right="1rem"
                top="50%"
                transform="translateY(-50%)"
            >
                {slides.map((slide, index) => (
                    <Box
                        key={index}
                        width="3px"
                        height={index === currentSlide ? "120px" : "60px"}
                        bgColor={index === currentSlide ? 'white' : 'gray.500'}
                        cursor="pointer"
                        mb={index !== slides.length - 1 ? '1rem' : '0'}
                        transition="height 0.3s ease-in-out, background-color 0.3s ease-in-out"
                        onClick={() => handleSlideChange(index)}
                    />
                ))}
                <Box
                    display="flex"
                    alignItems="center"
                    mt="1rem"
                    color="white"
                    fontSize="18px"
                >
                    <Text fontSize="22px" display="inline-block" mr='2px' >{currentSlide + 1}</Text>
                    <Text color="gray" display="inline-block">/{slides.length}</Text>
                </Box>
            </Box>

        </Box>
    );
}
