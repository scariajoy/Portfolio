export class TimelineEvent{
    Title?: string;
    EventStartDate?: Date;
    EventEndDate?: Date;
    Description?: string;

    /**
     *
     */
    constructor(title?: string, eventStartDate?: Date, eventEndDate?: Date, Description?: string) {
        this.Title = title;
        this.EventStartDate = eventStartDate;
        this.EventEndDate = eventEndDate;
        this.Description = Description;

    }
}