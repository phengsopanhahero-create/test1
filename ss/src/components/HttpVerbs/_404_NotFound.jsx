import React from 'react';
import NotFoundImage_1 from '../../assets/errors/not_found_1.png';
import { useTranslation } from 'react-i18next';

const NotFound = () => {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center justify-center h-screen text-center text-2xl font-bold">
            <img
                src={NotFoundImage_1}
                alt="Page Not Found"
                className="max-w-sm object-cover mb-4"
                width={200}
            />
            <div>404 - {t('pageNotFound')}</div>
        </div>
    );
};

export default NotFound;