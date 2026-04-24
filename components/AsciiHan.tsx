/**
 * ASCII rendering of 한 (han).
 * Layout:
 *   ㅎ  ㅏ      (initial + medial, top half)
 *     ㄴ        (final, across the bottom)
 */

const art = `          ######              ####
          ######              ####
                              ####
    ###################       ####
    ###################       ####
                              ####
          #######             ###############
        ##       ##           ###############
       ##         ##          ####
       ##         ##          ####
       ##         ##          ####
        ##       ##           ####
          #######             ####

    ####
    ####
    ####
    ####
    #########################################
    #########################################   `;

export function AsciiHan() {
  return (
    <pre aria-label="한" className="ascii" style={{ fontSize: "10px" }}>
      {art}
    </pre>
  );
}
