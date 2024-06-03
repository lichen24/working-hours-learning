import { Card, CardBody, Text, Image} from '@chakra-ui/react';
import { StaffProps } from '../../../types/StaffProps';

export const StaffCard = ({ staff }: { staff: StaffProps }) => {
    return (
        <Card w = '300px'>
            <CardBody>
            <CardBody>
                <Image></Image>
                <Text>{staff.name}</Text>
                <Text>{staff.email}</Text>
                <Text>{staff.role}</Text>
            </CardBody>
            </CardBody>
        </Card>
    );
};
