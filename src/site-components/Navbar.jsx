"use client";
import React from "react";
import Block from "./_Builtin/Block";
import Image from "./_Builtin/Image";
import Link from "./_Builtin/Link";
import NavbarBrand from "./_Builtin/NavbarBrand";
import NavbarButton from "./_Builtin/NavbarButton";
import NavbarMenu from "./_Builtin/NavbarMenu";
import NavbarWrapper from "./_Builtin/NavbarWrapper";
import * as _interactions from "./interactions";

const _interactionsData = JSON.parse(
    '{"events":{"e-862":{"id":"e-862","name":"","animationType":"custom","eventTypeId":"PAGE_SCROLL_UP","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-69","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-863"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]},"targets":[{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":null,"direction":null,"effectIn":null},"createdOn":1732075927630},"e-863":{"id":"e-863","name":"","animationType":"custom","eventTypeId":"PAGE_SCROLL_DOWN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-70","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-862"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]},"targets":[{"id":"wf-page-id","appliesTo":"PAGE","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":0,"scrollOffsetUnit":"%","delay":null,"direction":null,"effectIn":null},"createdOn":1732075927636},"e-890":{"id":"e-890","name":"","animationType":"preset","eventTypeId":"NAVBAR_OPEN","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-72","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-899"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d0d8461a-455f-b325-de0a-77ae06f63083","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d0d8461a-455f-b325-de0a-77ae06f63083","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1732131732668},"e-899":{"id":"e-899","name":"","animationType":"preset","eventTypeId":"NAVBAR_CLOSE","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-73","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-890"}},"mediaQueries":["main","medium","small","tiny"],"target":{"id":"d0d8461a-455f-b325-de0a-77ae06f63083","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d0d8461a-455f-b325-de0a-77ae06f63083","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1732131732668},"e-900":{"id":"e-900","name":"","animationType":"preset","eventTypeId":"MOUSE_OVER","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-61","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-901"}},"mediaQueries":["main","medium"],"target":{"id":"d0d8461a-455f-b325-de0a-77ae06f630c2","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d0d8461a-455f-b325-de0a-77ae06f630c2","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1732136059710},"e-901":{"id":"e-901","name":"","animationType":"preset","eventTypeId":"MOUSE_OUT","action":{"id":"","actionTypeId":"GENERAL_START_ACTION","config":{"delay":0,"easing":"","duration":0,"actionListId":"a-62","affectedElements":{},"playInReverse":false,"autoStopEventId":"e-900"}},"mediaQueries":["main","medium"],"target":{"id":"d0d8461a-455f-b325-de0a-77ae06f630c2","appliesTo":"ELEMENT","styleBlockIds":[]},"targets":[{"id":"d0d8461a-455f-b325-de0a-77ae06f630c2","appliesTo":"ELEMENT","styleBlockIds":[]}],"config":{"loop":false,"playInReverse":false,"scrollOffsetValue":null,"scrollOffsetUnit":null,"delay":null,"direction":null,"effectIn":null},"createdOn":1732136059710}},"actionLists":{"a-69":{"id":"a-69","title":"Nav Enter","actionItemGroups":[{"actionItems":[{"id":"a-69-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"","duration":500,"target":{"selector":".navbar-component","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb1"]},"yValue":-90,"xUnit":"PX","yUnit":"px","zUnit":"PX"}}]},{"actionItems":[{"id":"a-69-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuad","duration":400,"target":{"selector":".navbar-component","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb1"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":true,"createdOn":1731978970006},"a-70":{"id":"a-70","title":"Nav Leave","actionItemGroups":[{"actionItems":[{"id":"a-70-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"outQuad","duration":400,"target":{"id":"d0d8461a-455f-b325-de0a-77ae06f63083"},"yValue":-90,"xUnit":"PX","yUnit":"px","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1731978970006},"a-72":{"id":"a-72","title":"Navbar [open menu] 5","actionItemGroups":[{"actionItems":[{"id":"a-72-n","actionTypeId":"STYLE_SIZE","config":{"delay":0,"easing":"inOutQuint","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-middle","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdad"]},"widthValue":0,"widthUnit":"px","heightUnit":"PX","locked":false}},{"id":"a-72-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-bottom","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb3"]},"yValue":-8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-72-n-3","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bda7"]},"yValue":8,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-72-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bda7"]},"zValue":-45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-72-n-5","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-bottom","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb3"]},"zValue":45,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1665959531189},"a-73":{"id":"a-73","title":"Navbar [close menu] 5","actionItemGroups":[{"actionItems":[{"id":"a-73-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-bottom","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb3"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-73-n-2","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"inOutQuint","duration":600,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bda7"]},"yValue":0,"xUnit":"PX","yUnit":"px","zUnit":"PX"}},{"id":"a-73-n-3","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-bottom","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdb3"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-73-n-4","actionTypeId":"TRANSFORM_ROTATE","config":{"delay":0,"easing":"inOutQuint","duration":400,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-top","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bda7"]},"zValue":0,"xUnit":"DEG","yUnit":"DEG","zUnit":"deg"}},{"id":"a-73-n-5","actionTypeId":"STYLE_SIZE","config":{"delay":400,"easing":"inOutQuint","duration":200,"target":{"useEventTarget":"CHILDREN","selector":".menu-icon-line-middle","selectorGuids":["da8384cf-2a16-6bb2-4c78-3c9926b6bdad"]},"widthValue":24,"widthUnit":"px","heightUnit":"PX","locked":false}}]}],"useFirstGroupAsInitialState":false,"createdOn":1665959531189},"a-61":{"id":"a-61","title":"Button Hover On","actionItemGroups":[{"actionItems":[{"id":"a-61-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":350,"target":{},"xValue":3,"xUnit":"px","yUnit":"PX","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1670819011686},"a-62":{"id":"a-62","title":"Button Hover Off","actionItemGroups":[{"actionItems":[{"id":"a-62-n","actionTypeId":"TRANSFORM_MOVE","config":{"delay":0,"easing":"ease","duration":350,"target":{},"xValue":0,"xUnit":"px","yUnit":"PX","zUnit":"PX"}}]}],"useFirstGroupAsInitialState":false,"createdOn":1670819011686}},"site":{"mediaQueries":[{"key":"main","min":992,"max":10000},{"key":"medium","min":768,"max":991},{"key":"small","min":480,"max":767},{"key":"tiny","min":0,"max":479}]}}'
);

export function Navbar(
    {
        as: _Component = NavbarWrapper
    }
) {
    _interactions.useInteractions(_interactionsData);

    return (
        <_Component
            className="navbar-component"
            config={{
                easing: "ease",
                easing2: "ease",
                duration: 600,
                docHeight: true,
                noScroll: true,
                animation: "default",
                collapse: "medium"
            }}
            data-w-id="d0d8461a-455f-b325-de0a-77ae06f63083"
            tag="div"><Block className="container-nav" tag="div"><NavbarBrand
                    className="navbar-logo-link"
                    options={{
                        href: "https://thepatientadvocacy.company/"
                    }}><Image
                        alt=""
                        className="image"
                        height="Auto"
                        loading="lazy"
                        src="https://cdn.prod.website-files.com/69443f8f28dc7646125aa859/69449e27dc1f1762163a7481_Original%20Logo.ico"
                        width="3000" /></NavbarBrand><NavbarMenu className="navbar-menu" role="navigation" tag="nav"><Block className="navbar-menu-left" tag="div"><Link
                            block="inline"
                            button={false}
                            className="navlink-wrapper"
                            options={{
                                href: "https://thepatientadvocacy.company/"
                            }}><Block tag="div">{"Home"}</Block></Link><Link
                            block="inline"
                            button={false}
                            className="navlink-wrapper"
                            options={{
                                href: "https://thepatientadvocacy.company/services"
                            }}><Block tag="div">{"Services"}</Block></Link><Link
                            block="inline"
                            button={false}
                            className="navlink-wrapper"
                            options={{
                                href: "https://thepatientadvocacy.company/about"
                            }}><Block tag="div">{"About"}</Block></Link><Link
                            block="inline"
                            button={false}
                            className="navlink-wrapper"
                            options={{
                                href: "https://thepatientadvocacy.company/pricing"
                            }}><Block tag="div">{"Pricing"}</Block></Link><Link
                            block="inline"
                            button={false}
                            className="navlink-wrapper"
                            options={{
                                href: "/onboarding"
                            }}><Block tag="div">{"For Medical Experts"}</Block></Link><Link
                            block=""
                            button={true}
                            className="primary-button inside-mobile-nav"
                            options={{
                                href: "/onboarding"
                            }}>{"Join as Expert"}</Link></Block></NavbarMenu><Block className="right-side-nav-wrap" tag="div"><Link
                        block="inline"
                        button={false}
                        className="primary-button on-nav"
                        data-w-id="d0d8461a-455f-b325-de0a-77ae06f630c2"
                        options={{
                            href: "https://thepatientadvocacy.company/portal"
                        }}><Block tag="div">{"Join Now"}</Block></Link><NavbarButton className="navbar-menu-button" tag="div"><Block className="menu-icon" tag="div"><Block className="menu-icon-line-top" tag="div" /><Block className="menu-icon-line-middle" tag="div"><Block className="menu-icon-line-middle-inner" tag="div" /></Block><Block className="menu-icon-line-bottom" tag="div" /></Block></NavbarButton></Block></Block></_Component>
    );
}