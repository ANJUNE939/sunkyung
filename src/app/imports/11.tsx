import imgRectangle from "figma:asset/2a582b37246aef0d7ad37b2d015f30682118444a.png";
import imgRectangle1 from "figma:asset/88df8c90ef3e17294b88e44224f1ac1dd6741966.png";

function Group() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Group">
      <div className="absolute inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle} />
        </div>
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Group">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Group">
      <Group1 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Group">
      <div className="absolute inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Rectangle">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-0 max-w-none size-full top-0" src={imgRectangle1} />
        </div>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Group">
      <Group3 />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="absolute contents inset-[31.2%_8.8%_31.2%_8.75%]" data-name="Mask group">
      <Group2 />
      <Group4 />
    </div>
  );
}

export default function Component11() {
  return (
    <div className="relative size-full" data-name="1 1">
      <MaskGroup />
    </div>
  );
}