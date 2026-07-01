import { extendTheme } from "native-base";

export const theme = extendTheme({
    fontConfig: {
        "SF Pro Display": {
            100: {
                normal: "SF Pro Display-Light",
                italic: "SF Pro Display-LightItalic",
            },
            200: {
                normal: "SF Pro Display-Light",
                italic: "SF Pro Display-LightItalic",
            },
            300: {
                normal: "SF Pro Display-Light",
                italic: "SF Pro Display-LightItalic",
            },
            400: {
                normal: "SF Pro Display-Regular",
                italic: "SF Pro Display-Italic",
            },
            500: {
                normal: "SF Pro Display-Medium",
            },
            600: {
                normal: "SF Pro Display-Medium",
                italic: "SF Pro Display-MediumItalic",
            },
            // Add more variants
            700: {
                normal: 'SF Pro Display-Bold',
            },
            800: {
                normal: 'SF Pro Display-Bold',
                italic: 'SF Pro Display-BoldItalic',
            },
            900: {
                normal: 'SF Pro Display-Bold',
                italic: 'SF Pro Display-BoldItalic',
            },
        },
    },

    colors: {

        neutral: {
            1: '#26292F',
            2: '#808080',
            3: '#DEDEDE',
            4: '#FFFFFF',
        },

        primary: {
            1: '#33924B',
            2: '#F0FAF2',
            3: '#CEEED6',
        },

        semantic: {
            1: '#FA5454',
            2: '#FFF0F0',
            3: '#F8DB42',
            4: '#1082EB',
        },

        background2: {
            1: '#FAFAFA',
            2: '#F0F0F0',
            3: '#BCBCBC',
        }

    },

    fonts: {
        heading: "SF Pro Display",
        body: "SF Pro Display",
        mono: "SF Pro Display",
        text: "SF Pro Display",
        input: "SF Pro Display",
    },
});
