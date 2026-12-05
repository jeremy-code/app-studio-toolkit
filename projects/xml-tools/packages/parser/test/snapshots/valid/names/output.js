module.exports = {
  cst: {
    name: "document",
    children: {
      element: [
        {
          name: "element",
          children: {
            OPEN: [
              { image: "<", startOffset: 0, endOffset: 0, tokenType: "OPEN" },
            ],
            Name: [
              {
                image: "note",
                startOffset: 1,
                endOffset: 4,
                tokenType: "Name",
              },
            ],
            START_CLOSE: [
              { image: ">", startOffset: 5, endOffset: 5, tokenType: "CLOSE" },
            ],
            content: [
              {
                name: "content",
                children: {
                  element: [
                    {
                      name: "element",
                      children: {
                        OPEN: [
                          {
                            image: "<",
                            startOffset: 6,
                            endOffset: 6,
                            tokenType: "OPEN",
                          },
                        ],
                        Name: [
                          {
                            image: "",
                            startOffset: null,
                            endOffset: null,
                            tokenType: "Name",
                            isInsertedInRecovery: true,
                          },
                        ],
                        SLASH_CLOSE: [
                          {
                            image: "/>",
                            startOffset: 9,
                            endOffset: 10,
                            tokenType: "SLASH_CLOSE",
                          },
                        ],
                      },
                      location: { startOffset: 6, endOffset: 10 },
                    },
                    {
                      name: "element",
                      children: {
                        OPEN: [
                          {
                            image: "<",
                            startOffset: 11,
                            endOffset: 11,
                            tokenType: "OPEN",
                          },
                        ],
                        Name: [
                          {
                            image: "",
                            startOffset: null,
                            endOffset: null,
                            tokenType: "Name",
                            isInsertedInRecovery: true,
                          },
                        ],
                        SLASH_CLOSE: [
                          {
                            image: "/>",
                            startOffset: 15,
                            endOffset: 16,
                            tokenType: "SLASH_CLOSE",
                          },
                        ],
                      },
                      location: { startOffset: 11, endOffset: 16 },
                    },
                  ],
                },
                location: { startOffset: 6, endOffset: 16 },
              },
            ],
            SLASH_OPEN: [
              {
                image: "</",
                startOffset: 17,
                endOffset: 18,
                tokenType: "SLASH_OPEN",
              },
            ],
            END_NAME: [
              {
                image: "note",
                startOffset: 19,
                endOffset: 22,
                tokenType: "Name",
              },
            ],
            END: [
              {
                image: ">",
                startOffset: 23,
                endOffset: 23,
                tokenType: "CLOSE",
              },
            ],
          },
          location: { startOffset: 0, endOffset: 23 },
        },
      ],
      misc: [
        {
          name: "misc",
          children: {
            SEA_WS: [
              {
                image: "\n",
                startOffset: 24,
                endOffset: 24,
                tokenType: "SEA_WS",
              },
            ],
          },
          location: { startOffset: 24, endOffset: 24 },
        },
      ],
    },
    location: { startOffset: 0, endOffset: 24 },
  },
};
