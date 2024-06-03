import { Card, CardBody, Text, Image} from '@chakra-ui/react';
import React from 'react';
import { StaffProps } from '../../../types/StaffProps';

export const StaffCard = ({ staff }: { staff: StaffProps }) => {
    return (
        <Card>
            <CardBody>
            <CardBody>
                
                <Text>{staff.name}</Text>
                <Text>{staff.email}</Text>
                <Text>{staff.role}</Text>
            </CardBody>
            </CardBody>
        </Card>
    );
};
