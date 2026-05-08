import{ Notification } from "./types/notification";
export const getWeight = (type: string): number =>{
    switch(type)
    {
        case"Placement":
        return 3;

        case "Result":
            return 2;

        case "Event":
            return 1;
        
            default:
                return 0;
    } 
};

export const sortNotifications = (notifications: Notification[]): Notifications[] => {return notifications.sort((a,b) => 
    {
        const weightDiff=
        getWeight(b.type) -getWeight(a.Type);
        
        if (weightDiff !== 0)
        {
            return weightDiff;
        }

        return( new Date(b.Timestamp).getTime() new Date(a.Timestamp).getTime()); 
    });
};