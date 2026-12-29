const pages = [
    ['FashionDesign-website', 'Traditional Fashions'],
    ['Help_Desk', 'SUIET Helpdesk'],
    ['Hackathon', 'GyaanYug'],
    ['movie_search', 'Movie search'],
    ['Quiz_Game', 'Quiz game'],
    ['Drumkit', 'Drum kit'],
    ['Dicegame', 'Dice game'],
    ['Birthday_Countdown_Timmer', 'Birthday countdown'],
    ['Color_Generator', 'Color generator'],
    ['Responsive_Contat_us-page', 'Responsive contact page'],
    ['My_Portfolio', 'React portfolio'],
    ['My_Porfolio', 'Personal portfolio'],
    ['Portfolio-website', 'Early portfolio'],
]

export const websites = [
    ['React', 'TextUtils', '/demos/text-utils/'],
    ['recruit', 'Recruit by Mantrika AI', '/demos/recruit/'],
    ['wedding-card', 'Wedding card', '/demos/wedding-card/'],
    ['To_Do_List', 'Task list · tab session', '/demos/To_Do_List/'],
    ['To_Do_List2-database', 'Task list · browser storage', '/demos/To_Do_List2-database/'],
    ['web-tech_html', 'First HTML exercise', '/demos/web-tech_html/'],
    ['Nisha_weds_Sharath', 'Wedding invitation', 'https://nisha-weds-sharath.vercel.app/'],
    ['Shri-Nidhi-Store', 'Sri Nidhi Store', 'https://srinidhi.store/'],
    ...pages.map(([name, title]) => [name, title, 'https://nikhil-u-kundar.github.io/' + name + '/']),
].map(([name, title, url]) => ({ name, title, url }))
