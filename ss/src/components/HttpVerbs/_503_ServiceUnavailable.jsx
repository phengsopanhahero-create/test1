import React from 'react';
import ServiceUnavailable_1 from '../../assets/serviceUnavailable/serviceUnavailable_1.png'
import { useTranslation } from 'react-i18next';

const ServiceUnavailable = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center text-2xl font-bold">
            <img
                src={ServiceUnavailable_1}
                alt="Page Not Found"
                className="max-w-sm object-cover mb-4"
                width={200}
            />
            <div>503 - {t('serviceUnavailable')}</div>
        </div>
    );
};

export default ServiceUnavailable;