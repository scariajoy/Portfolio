export class Skill{
    imgSrc?: string
    skillName?: string

    constructor(skillName?: string, imgSrc?: string){
        this.imgSrc = imgSrc;
        this.skillName = skillName
    }
}