import { Text, Flex, Image} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { StaffProps } from '../../../types/StaffProps';
import defaultAvatar from '../../../assets/staffAvatar1.png';



export const StaffCard = ({ staff }: { staff: StaffProps }) => {
    const [imageUrl, setImageUrl] = useState<string>(defaultAvatar);

    useEffect(() => {
        const loadImage = async () => {
            if (staff.img) {
                try {
                    const img = await import(`${staff.img}`);
                    setImageUrl(img.default);
                } catch (error) {
                    setImageUrl(defaultAvatar);
                }
            } else {
                setImageUrl(defaultAvatar);
            }
        };

        loadImage();
    }, [staff.img]);

    return (
        <Flex w = '215px' h='350px' marginLeft='15px' marginBottom='15px' borderRadius={'0px'} direction='column' textAlign='center'>
            <Image 
                src={imageUrl} 
                h='215' 
                borderRadius='100%' 
                objectFit='cover' 
                objectPosition='0 0'
                ></Image>
            <Text marginTop='10px'>{staff.lastName} {staff.firstName}</Text>
            <Text fontSize='14px'>{staff.email}</Text>
        </Flex>
    );
};
