import imgRectangle1 from "figma:asset/2a582b37246aef0d7ad37b2d015f30682118444a.png";
import imgRectangle2 from "figma:asset/88df8c90ef3e17294b88e44224f1ac1dd6741966.png";
import { imgRectangle } from "./svg-rl3zg";

/**
 * @figmaAssetKey 77239a2a755f062229d3d8646dc3eeba59842d09
 */
function ClipPathGroup({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Clip path group">
      <div className="absolute contents inset-0" data-name="Group">
        <div className="absolute contents inset-0" data-name="Mask group">
          <div className="absolute contents inset-0" data-name="Group">
            <div className="absolute contents inset-0" data-name="Group">
              <div className="absolute contents inset-0" data-name="Group">
                <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_-0.001px] mask-size-[1583px_406px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute contents inset-0" data-name="Group">
            <div className="absolute contents inset-0" data-name="Group">
              <div className="absolute inset-0 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-0.002px_-0.001px] mask-size-[1583px_406px]" data-name="Rectangle" style={{ maskImage: `url('${imgRectangle}')` }}>
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ClipPathGroup1() {
  return <ClipPathGroup className="relative size-full" />;
}