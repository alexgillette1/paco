"use client";
import React from "react";
import Block from "./_Builtin/Block";
import FormBlockLabel from "./_Builtin/FormBlockLabel";
import FormButton from "./_Builtin/FormButton";
import FormErrorMessage from "./_Builtin/FormErrorMessage";
import FormForm from "./_Builtin/FormForm";
import FormSuccessMessage from "./_Builtin/FormSuccessMessage";
import FormTextInput from "./_Builtin/FormTextInput";
import FormWrapper from "./_Builtin/FormWrapper";
import Image from "./_Builtin/Image";
import Link from "./_Builtin/Link";
import Section from "./_Builtin/Section";
import Superscript from "./_Builtin/Superscript";

export function Footer(
    {
        as: _Component = Section
    }
) {
    return (
        <_Component
            className="footer"
            grid={{
                type: "section"
            }}
            tag="div"><Block className="top-footer-container" tag="div"><Block
                    className="column-brand"
                    id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e40-ebbc1e3e"
                    tag="div"><Block className="footer-brand-container" tag="div"><Link
                            block="inline"
                            button={false}
                            className="brand"
                            options={{
                                href: "#"
                            }}><Image
                                alt=""
                                height="auto"
                                loading="lazy"
                                src="https://cdn.prod.website-files.com/69443f8f28dc7646125aa859/694496b9b55b265a45d035fb_Transparent%20Logo.png"
                                width="188" /></Link><Block className="body-m" tag="div">{"Never face a serious diagnosis alone. "}</Block></Block></Block><Block id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e46-ebbc1e3e" tag="div"><Block
                        className="footer-grid"
                        id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e47-ebbc1e3e"
                        tag="div"><Block className="column" tag="div"><Block className="uppercase-s" tag="div">{"Landing"}</Block><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Home"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"About"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Pricing"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Services"}</Link></Block><Block
                            className="column"
                            id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e53-ebbc1e3e"
                            tag="div"><Block className="uppercase-s" tag="div">{"other"}</Block><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"News"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Contact"}</Link></Block><Block className="column" tag="div"><Block className="uppercase-s" tag="div">{"Template"}</Block><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Style Guide"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Changelog"}</Link><Link
                                block=""
                                button={false}
                                className="footer-link"
                                options={{
                                    href: "#"
                                }}>{"Privacy Policy / ToS "}</Link></Block></Block></Block><FormWrapper
                    className="form-on-footer"
                    id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e63-ebbc1e3e"><Block tag="div"><Block tag="div">{"Join our newsletter to never miss out on health updates."}</Block></Block><FormForm
                        className="form-wrapper-contained"
                        data-name="Email Form"
                        id="email-form-landing-hero-b"
                        method="get"
                        name="email-form"><Block className="field-wrapper" tag="div"><FormBlockLabel className="field-label" htmlFor="email-landing-hero-b-2">{"Email Address"}</FormBlockLabel><FormTextInput
                                autoFocus={false}
                                className="form-input on-footer"
                                data-name="Email"
                                disabled={false}
                                id="email-landing-hero-b"
                                maxLength={256}
                                name="email"
                                placeholder="info@company.com"
                                required={true}
                                type="email" /></Block><FormButton
                            className="primary-button _100"
                            data-wait="Please wait..."
                            id="w-node-_9794a6a8-a640-19b6-279b-0f8debbc1e6c-ebbc1e3e"
                            type="submit"
                            value="Join" /></FormForm><FormSuccessMessage className="success-message"><Block tag="div">{"Thank you! Your submission has been received!"}</Block></FormSuccessMessage><FormErrorMessage className="error-message"><Block tag="div">{"Oops! Something went wrong while submitting the form."}</Block></FormErrorMessage></FormWrapper></Block><Block className="footer-fine-print-container" tag="div"><Block className="other-links-wrap" tag="div"><Block tag="div"><Block className="fine-print-text" tag="div">{"The Patient Advcocacy Company of New York"}<Superscript>{"©"}</Superscript>{" - 2025 - Made with Love in NYC"}</Block></Block><Block className="flex-h footer-fine-links" tag="div"><Link
                            block=""
                            button={false}
                            className="fine-link"
                            options={{
                                href: "https://linkedin.com",
                                target: "_blank"
                            }}>{"LinkedIn"}</Link><Link
                            block=""
                            button={false}
                            className="fine-link"
                            options={{
                                href: "https://facebook.com",
                                target: "_blank"
                            }}>{"Facebook"}</Link><Link
                            block=""
                            button={false}
                            className="fine-link"
                            options={{
                                href: "https://instagram.com",
                                target: "_blank"
                            }}>{"Instagram"}</Link></Block></Block></Block><Block className="fine-print-container" tag="div"><Block className="fine-print" tag="div">{"The Patient AdvocacyCompany of New York is not a licensed healthcare provider, and general advice accessed through the platform is strictly provided for informational purposes only. Our commitment is to provide safe, reliable, and patient-centered access to advice and advocacy. For more information about our policies and compliance, please view our Terms of Service or contact our support team."}</Block></Block></_Component>
    );
}