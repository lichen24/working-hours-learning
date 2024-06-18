import { Text, Flex, Image} from '@chakra-ui/react';
import { useEffect, useState } from 'react';
import { StaffProfile } from '../../../types/StaffProps';
import defaultAvatar from '../../../assets/staffAvatar1.png';



export const StaffCard = ({ staff }: { staff: StaffProfile }) => {
    const [imageUrl, setImageUrl] = useState<string>(defaultAvatar);

    useEffect(() => {
        const loadImage = async () => {
            if (staff.profilePicture) {
                try {
                    const img = await import(`${staff.profilePicture}`);
                    setImageUrl(img.default);
                } catch (error) {
                    setImageUrl(defaultAvatar);
                }
            } else {
                setImageUrl(defaultAvatar);
            }
        };

        loadImage();
    }, [staff.profilePicture]);

    return (
        <Flex 
            w = '180px' 
            h='300px' 
            marginLeft='16px'
            marginRight='16px' 
            marginBottom='15px' 
            borderRadius={'0px'} 
            direction='column' 
            textAlign='center'>
            <Image 
                src={imageUrl} 
                h='180' 
                borderRadius='100%' 
                objectFit='cover' 
                objectPosition='0 0'
                ></Image>
            <Text marginTop='10px'>{staff.lastName} {staff.firstName}</Text>
            <Text fontSize='14px' color='firma.shade'>{staff.email}</Text>
            <Text fontSize='14px' color='firma.shade'>{staff.discord}</Text>
            <Text fontSize='14px' color='firma.shade'>{staff.linkedIn}</Text>
        </Flex>
    );
};
