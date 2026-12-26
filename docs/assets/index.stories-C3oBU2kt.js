import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{M as m}from"./index-DSEqWxYg.js";import{r as a}from"./index-BioFo8Zg.js";/* empty css                 */import{l as s}from"./logic-PZ8iGZzI.js";import"./index-yBjzXJbu.js";import"./index-BVunWtoY.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./index-CYbclEXe.js";import"./index-POm48AoB.js";import"./index-BXaK3yzr.js";import"./index-C6Uoqf36.js";import"./index-DPGXufSl.js";import"./index-D619EAaP.js";const N={title:"form/DateTimeInput/_components/MobileDrawerDateTimeCalendar",component:m,tags:["autodocs"]},o={render:function(){const[D,l]=a.useState(!1),[e,d]=a.useState(null),i=()=>l(!1),C=()=>l(!0),h=()=>e,w=a.useCallback(n=>{const[t,V]=e?s.getHoursAndMinutesFromDate(e):[0,0],f=s.addHoursAndMinutesToDate(n,t,V);d(f)},[e]),b=a.useCallback(n=>{if(e){const t=s.addHoursAndMinutesToDate(e,n[0],n[1]);d(t)}},[e]);return r.jsxs("div",{children:[r.jsx("button",{type:"button",onClick:C,children:"Open"}),r.jsx(m,{calendarDropdownValue:e,onCalendarChange:w,isOpen:D,onClose:i,onSubmit:h,afterSubmit:i,onTimeChange:b})]})}};var u,p,c;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    const [calendarDropdownValue, setCalendarDropdownValue] = useState<Date | null>(null);
    const handleClose = () => setIsOpen(false);
    const handleOpen = () => setIsOpen(true);
    const handleSubmit = () => calendarDropdownValue;
    const handleCalendarChange = useCallback((newValue: Date) => {
      const [hours, minutes] = calendarDropdownValue ? logic.getHoursAndMinutesFromDate(calendarDropdownValue) : [0, 0];
      const newDate = logic.addHoursAndMinutesToDate(newValue, hours, minutes);
      setCalendarDropdownValue(newDate);
    }, [calendarDropdownValue]);
    const handleTimePickerChange = useCallback((newValue: [number, number]) => {
      if (calendarDropdownValue) {
        const newDate = logic.addHoursAndMinutesToDate(calendarDropdownValue, newValue[0], newValue[1]);
        setCalendarDropdownValue(newDate);
      }
    }, [calendarDropdownValue]);
    return <div>
                <button type={'button'} onClick={handleOpen}>
                    Open
                </button>
                <MobileDrawerDateTimeCalendar calendarDropdownValue={calendarDropdownValue} onCalendarChange={handleCalendarChange} isOpen={isOpen} onClose={handleClose} onSubmit={handleSubmit} afterSubmit={handleClose} onTimeChange={handleTimePickerChange} />
            </div>;
  }
}`,...(c=(p=o.parameters)==null?void 0:p.docs)==null?void 0:c.source}}};const Q=["Default"];export{o as Default,Q as __namedExportsOrder,N as default};
