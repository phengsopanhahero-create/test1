import '../../styles/index.css'
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Image } from "../Image";
import { BurgerMenuButton } from '../Buttons/BurgerMenuButton';
import Button from '../Buttons/Button';
import { useTranslation } from 'react-i18next';
import ChildSelect from '../Dropdowns/ChildSelect';

const Navbar = () => {

    const { i18n, t } = useTranslation()
    const navigate = useNavigate()
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng)
    }

    const [open, setOpen] = useState(false)
    const updateTitle = (title) => {
        document.title = `${t(title)} - ស៊ាម ផេង ចុងភៅរស្មីប៉ោយប៉ែត`;
    }

    const languageOptions = [
        { value: "en", label: t("english") + ' - English', countryCode: "GB" },
        { value: "km", label: t("khmer") + ' - Khmer', countryCode: "KH" },
        { value: "zh", label: t("chinese") + ' - Chinese', countryCode: "CN" },
    ];

    const handleSwitchNavMenu = (e) => {
        e.preventDefault();

        const href = String(e.target.href);

        if (href.includes('#home')) {
            updateTitle(t("home"));
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById('home');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 0);
        } else if (href.includes('#food-set')) {
            updateTitle(t("foodMenu"));
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById('food-set');
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 500);
        }
    };

    return (
        <div className='navbar bg-white shadow-xl shadow-dark fixed w-full px-5 md:px-0 py-0 md:py-2 lg:py-2 xl:py-2'>
            <div className='flex items-center sm:justify-between md:justify-between lg:justify-evenly'>
                <div className='flex w-full lg:w-2/5 lg:justify-around sm:mx-5'>
                    {/*LOGO*/}
                    <div className='flex'>
                        <Link to='/' onClick={() => updateTitle('home')} className='flex items-center gap-4 text-2xl font-bold'>
                            <Image className={`w-10 h-10 border-1 border-red-200 rounded-full`} src='/logo/chef_logo_head.png' w='100' h='100' />
                            <div className="flex flex-col items-center">
                                <div
                                    className="text-amber-500 text-sm font-extrabold text-stroke koulen-regular"
                                >
                                    ស៊ាម ផេង
                                </div>
                                <div className="text-amber-500 text-sm font-extrabold text-stroke koulen-regular">
                                    ចុងភៅរស្មីប៉ោយប៉ែត
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/*DESKTOP MENU*/}

                    <div className='hidden lg:hidden xl:flex items-center gap-8 xl:gap-12 font-medium oswald-text'>
                        <a href='#home' onClick={handleSwitchNavMenu}>{t("home")}</a>
                        <a href='#food-set' onClick={handleSwitchNavMenu}>{t("foodMenu")}</a>
                        <Link to='/about-us' onClick={() => updateTitle(t('aboutUs'))}>{t("aboutUs")}</Link>
                    </div>
                </div>

                <div className='hidden md:hidden lg:hidden xl:flex items-center gap-8 xl:gap-12 font-medium oswald-text'>
                    <Button className='text-white bg-amber-400 px-8 py-2 outline-none focus:outline-none focus:ring-1 focus:ring-amber-600'>Contact Us</Button>
                </div>

                <ChildSelect
                    placeholder={t("switchLanguage")}
                    options={languageOptions}
                    value={i18n.language}
                    onChange={changeLanguage}
                    className="w-48 hidden md:hidden lg:hidden xl:flex items-center gap-8 xl:gap-12 font-medium oswald-text"
                />

                {/*MOBILE MENU*/}
                <div className='md:flex lg:flex xl:hidden'>
                    <div
                        className='cursor-pointer'
                        onClick={() => {
                            setOpen((prev) => !prev)
                        }}
                    >
                        <BurgerMenuButton isOpen={open} />
                    </div>
                    {/*MOBILE LINK LIST*/}
                    <div className={`fixed top-20 right-0 w-full h-screen bg-white z-40 transition-transform ease-in-out duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
                        <div className="h-1 w-full bg-gradient-to-r from-[rgb(255,0,0)] via-[rgb(13,255,0)] to-[rgb(17,0,255)]" />
                        <div className="flex flex-col items-center gap-8 font-medium text-lg justify-center h-full oswald-text">
                            <ChildSelect
                                placeholder={t("switchLanguage")}
                                options={languageOptions}
                                value={i18n.language}
                                onChange={changeLanguage}
                                className="w-1/2"
                            />
                            <a href='#home' onClick={handleSwitchNavMenu}>{t("home")}</a>
                            <a href='#food-set' onClick={handleSwitchNavMenu}>{t("foodMenu")}</a>
                            <Link to='/about-us' onClick={() => updateTitle(t('aboutUs'))}>{t("aboutUs")}</Link>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Navbar;
