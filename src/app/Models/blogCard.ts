export class BlogCard{
    Title?: string;
    InsertDate?: Date;
    ShortDescription?: string;
    ImgSrc?: string;

    /**
     * Used for blog card 
     * Provide title, insertDate, shortDescription, imgSrc
     */
    constructor(title?: string, insertDate?: Date, shortDescription?: string, imgSrc?: string) {
        this.Title = title;
        this.InsertDate = insertDate;
        this.ShortDescription = shortDescription;
        this.ImgSrc = imgSrc
    }
    
}