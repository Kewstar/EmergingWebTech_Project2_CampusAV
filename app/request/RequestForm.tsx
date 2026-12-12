'use client'
import { Equipment } from "@/lib/types";
import { useState } from "react";
import { emailRegex, FORM_ERROR_MESSAGES, MAX_LOAN_DAYS } from "./constants";
import { submitRequest } from "./actions";


interface RequestFormProps {
    allEquipment: Equipment[];
}

export function RequestForm({ allEquipment }: RequestFormProps) {
    const [itemId, setItemId] = useState("");
    const [requestedBy, setRequestedBy] = useState("");
    const [dept, setDept] = useState("");
    const [contactEmail, setContactEmail] = useState("");
    
    const [neededFrom, setNeededFrom] = useState("");
    const [neededUntil, setNeededUntil] = useState("");
    const [reasonOrEvent, setReasonOrEvent] = useState("");
    const [notes, setNotes] = useState("");
    const [trackingCode, setTrackingCode] = useState("");
    
    const [formErrorMsgs, setFormErrorMsgs] = useState<string[]>([]);


    async function handleOnSubmit(e: React.SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setTrackingCode("");

        const values = {
            itemId:        itemId.trim(),
            requestedBy:   requestedBy.trim(),
            dept:          dept.trim(),
            contactEmail:  contactEmail.trim(),
            reasonOrEvent: reasonOrEvent.trim(),
            neededFrom:    neededFrom.trim(),
            neededUntil:   neededUntil.trim(),
            notes:         notes.trim(),
        };
        const errors: string[] = [];

        if ( (!values.itemId) || (!values.requestedBy)   || (!values.contactEmail)  || 
             (!values.dept)   || (!values.reasonOrEvent) || (!values.neededFrom)    || (!values.neededUntil) 
        ) {
            errors.push(FORM_ERROR_MESSAGES.requiredFields);
        }

        if ( (values.contactEmail) && (!emailRegex.test(values.contactEmail)) ) 
            errors.push(FORM_ERROR_MESSAGES.invalidEmail);
        
        const today = new Date().toLocaleDateString("en-CA");
        if ( (values.neededFrom) && (values.neededFrom < today) )
            errors.push(FORM_ERROR_MESSAGES.startDateInPast);

        if ( (values.neededFrom) && (values.neededUntil) && (values.neededUntil < values.neededFrom) )
            errors.push(FORM_ERROR_MESSAGES.endDateBeforeStart);

        if ( (values.neededFrom) && (values.neededUntil) ) {
            const msPerDay = 1000 * 60 * 60 * 24;
            const loanDays = (new Date(values.neededUntil).getTime() - new Date(values.neededFrom).getTime()) / msPerDay;

            if (loanDays > MAX_LOAN_DAYS)
                errors.push(FORM_ERROR_MESSAGES.loanTooLong);
        }

        setFormErrorMsgs(errors); 

        if (errors.length > 0)
            return;

        const code = await submitRequest({
            itemId:        Number(values.itemId),
            requestedBy:   values.requestedBy,
            dept:          values.dept,
            contactEmail:  values.contactEmail,
            startDate:     values.neededFrom,
            endDate:       values.neededUntil,
            reasonOrEvent: values.reasonOrEvent,
            notes:         values.notes || undefined,
        });

        setTrackingCode(code);
        setItemId("");
        setRequestedBy("");
        setDept("");
        setContactEmail("");
        setReasonOrEvent("");
        setNeededFrom("");
        setNeededUntil("");
        setNotes("");
    }



    return (
        <form onSubmit={handleOnSubmit}>
            {trackingCode && <div>
                Request Submitted! Your Tracking Code is <strong>{trackingCode}</strong>.    
            </div>}

            <div className="FormBox">
                <label htmlFor="ItemSelect">Item:<span className="R">*</span></label>
                <select 
                    id="ItemSelect" 
                    value={itemId}
                    required
                    onChange={ (e) => setItemId(e.target.value) }
                >
                    <option value="">No item selected...</option>
                    {allEquipment.map( item =>
                        <option key={item.id} value={item.id}>{item.name}</option>
                    )}
                </select>
            </div>

            <div className="FormBox">
                <label htmlFor="RequestedBy">Your Name:<span className="R">*</span></label>
                <input 
                    type="text"
                    id="RequestedBy"
                    value={requestedBy}
                    required
                    onChange={ (e) => setRequestedBy(e.target.value) }
                />
            </div>

            <div className="FormBox">
                <label htmlFor="ContactEmail">Contact Email:<span className="R">*</span></label>
                <input 
                    id="ContactEmail" 
                    type="text" 
                    value={contactEmail}
                    required
                    onChange={ (e) => setContactEmail(e.target.value) } 
                />
            </div>

            <div className="FormBox">
                <label htmlFor="Dept">Department:<span className="R">*</span></label>
                <input 
                    id="Dept" 
                    type="text" 
                    value={dept}
                    required
                    onChange={ (e) => setDept(e.target.value) } 
                />
            </div>

            <div className="FormBox">
                <label htmlFor="ReasonOrEvent">Reason / Event:<span className="R">*</span></label>
                <input 
                    id="ReasonOrEvent" 
                    type="text" 
                    value={reasonOrEvent}
                    required
                    onChange={ (e) => setReasonOrEvent(e.target.value) } 
                /> 
            </div>

            
            <div className="FormBox">
                <label htmlFor="NeededFrom">Needed From:<span className="R">*</span></label>
                <input 
                    id="NeededFrom" 
                    type="date" 
                    value={neededFrom}
                    required
                    onChange={ (e) => setNeededFrom(e.target.value) } 
                />
            </div>

            <div className="FormBox">
                <label htmlFor="NeededUntil">Needed Until:<span className="R">*</span></label>
                <input 
                    id="NeededUntil" 
                    type="date" 
                    value={neededUntil}
                    required
                    onChange={ (e) => setNeededUntil(e.target.value) } 
                />
            </div>

            <div className="FormBox">
                <label htmlFor="Notes">Additional Notes:</label>
                <textarea 
                    id="Notes" 
                    rows={10}
                    value={notes}
                    onChange={ (e) => setNotes(e.target.value) } 
                />
            </div>

            <input type="submit" value="Submit Equipment Request" />

            { formErrorMsgs.length > 0 && 
                <ul>
                    {formErrorMsgs.map( (errorMsg, index) => 
                        <li key={index}>
                            {errorMsg}
                        </li>
                    )}
                </ul>
            }
        </form>
    )
}
