import {initialContent, type Listing} from "./catalog";
export const languages = [
 {code:"en", label:"English", flag:"EN"},
 {code:"vi", label:"Tiếng Việt", flag:"VI"},
 {code:"ko", label:"한국어", flag:"KO"},
 {code:"fr", label:"Français", flag:"FR"},
 {code:"ru", label:"Русский", flag:"RU"},
 {code:"zh", label:"简体中文", flag:"中文"}
] as const;
export type Locale=typeof languages[number]["code"];
export type OtherLocale=Exclude<Locale,"en">;
export type ListingTranslation={title?:string;description?:string;features?:string[];note?:string};
export function validLocale(v:string|null|undefined):Locale {return languages.some(l=>l.code===v)?v as Locale:"en"}
const rows=`
Stay§Lưu trú§숙박§Séjour§Проживание§住宿
Work§Làm việc§업무 공간§Travail§Работа§办公
Experience§Trải nghiệm§체험§Expériences§Впечатления§体验
Saved§Yêu thích§저장됨§Favoris§Избранное§收藏
PARTNER WITH US§HỢP TÁC CÙNG CHÚNG TÔI§파트너십 문의§DEVENEZ PARTENAIRE§СТАТЬ ПАРТНЁРОМ§与我们合作
Languages§Ngôn ngữ§언어§Langues§Языки§语言
Member account§Tài khoản thành viên§회원 계정§Compte membre§Личный кабинет§会员账户
Sign in / Join§Đăng nhập / Tham gia§로그인 / 가입§Connexion / Inscription§Войти / Регистрация§登录 / 注册
Sign in or create an account§Đăng nhập hoặc tạo tài khoản§로그인 또는 계정 만들기§Se connecter ou créer un compte§Войти или создать аккаунт§登录或创建账户
Member benefits§Ưu đãi thành viên§회원 혜택§Avantages membres§Преимущества участников§会员礼遇
Your member code§Mã ưu đãi của bạn§회원 코드§Votre code membre§Ваш код участника§您的会员优惠码
Retry loading member code§Thử tải lại mã ưu đãi§회원 코드 다시 불러오기§Réessayer de charger le code§Повторить загрузку кода§重新加载会员码
Your member code is automatically created when you sign in.§Mã ưu đãi được tự động tạo khi bạn đăng nhập.§로그인 시 회원 코드가 자동 발급됩니다.§Votre code membre est créé automatiquement lors de votre connexion.§Код участника создаётся автоматически при входе.§登录后将自动生成您的会员优惠码。
Join Jlivin and get your personal member code for direct booking enquiries.§Tham gia Jlivin để nhận mã ưu đãi cá nhân khi gửi yêu cầu đặt dịch vụ trực tiếp.§Jlivin에 가입하고 직접 예약 문의에 사용할 개인 회원 코드를 받으세요.§Rejoignez Jlivin et recevez votre code personnel pour vos demandes de réservation directe.§Присоединяйтесь к Jlivin и получите личный код для прямых запросов на бронирование.§加入 Jlivin，获取专属会员码，用于直接预订咨询。
Your code will be included when you enquire directly with our team.§Mã sẽ được đính kèm khi bạn gửi yêu cầu trực tiếp đến đội ngũ của chúng tôi.§직접 문의하시면 회원 코드가 함께 전달됩니다.§Votre code sera inclus dans vos demandes directes à notre équipe.§Ваш код будет включён в прямой запрос нашей команде.§直接向我们的团队咨询时将自动附上您的会员码。
Member offers are confirmed by our team before booking. Codes are not applied on external booking platforms.§Đội ngũ sẽ xác nhận ưu đãi trước khi đặt dịch vụ. Mã không áp dụng tự động trên nền tảng đặt bên ngoài.§회원 혜택은 예약 전 담당자가 확인합니다. 외부 예약 플랫폼에는 코드가 적용되지 않습니다.§Notre équipe confirme les offres avant la réservation. Les codes ne s’appliquent pas aux plateformes externes.§Команда подтвердит льготу до бронирования. Код не применяется на сторонних платформах.§会员优惠由团队在预订前确认。优惠码不适用于外部预订平台。
Copy code§Sao chép mã§코드 복사§Copier le code§Скопировать код§复制优惠码
Copied!§Đã sao chép!§복사 완료!§Copié !§Скопировано!§已复制！
Member code inactive. Contact our team.§Mã đã bị vô hiệu hóa. Vui lòng liên hệ đội ngũ.§회원 코드가 비활성화되었습니다. 담당자에게 문의해 주세요.§Code inactif. Contactez notre équipe.§Код неактивен. Свяжитесь с нашей командой.§会员码已停用，请联系我们的团队。
Your email and code are stored to manage membership.§Email và mã ưu đãi được lưu để quản lý thành viên.§회원 관리를 위해 이메일과 코드가 저장됩니다.§Votre e-mail et votre code sont enregistrés pour gérer votre adhésion.§Электронная почта и код сохраняются для управления членством.§您的电子邮箱和会员码将用于会员管理。
Sign out§Đăng xuất§로그아웃§Déconnexion§Выйти§退出登录
Continue exploring§Tiếp tục khám phá§계속 둘러보기§Continuer à explorer§Продолжить просмотр§继续探索
Something went wrong. Please try again.§Có lỗi xảy ra. Vui lòng thử lại.§문제가 발생했습니다. 다시 시도해 주세요.§Une erreur est survenue. Réessayez.§Произошла ошибка. Попробуйте снова.§出现问题，请重试。
Loading…§Đang tải…§불러오는 중…§Chargement…§Загрузка…§加载中…
Partner with Jlivin§Hợp tác cùng Jlivin§Jlivin과 함께하세요§Devenez partenaire de Jlivin§Станьте партнёром Jlivin§成为 Jlivin 合作伙伴
Let's grow together.§Cùng nhau phát triển.§함께 성장해요.§Grandissons ensemble.§Давайте расти вместе.§一起成长。
We welcome accommodation owners, travel agencies, local experience creators and business partners.§Chúng tôi chào đón chủ cơ sở lưu trú, đại lý du lịch, nhà cung cấp trải nghiệm và đối tác kinh doanh.§숙박 시설 운영자, 여행사, 현지 체험 제공자 및 사업 파트너를 환영합니다.§Nous accueillons les propriétaires d’hébergements, agences de voyage, créateurs d’expériences et partenaires commerciaux.§Приглашаем владельцев жилья, турагентства, организаторов впечатлений и деловых партнёров.§欢迎住宿业主、旅行社、本地体验服务商及商业伙伴。
Name§Họ tên§이름§Nom§Имя§姓名
Company / property§Công ty / cơ sở§회사 / 숙소§Entreprise / établissement§Компания / объект§公司 / 物业
Email§Email§이메일§E-mail§Эл. почта§电子邮箱
Partnership type§Loại hợp tác§파트너십 유형§Type de partenariat§Тип партнёрства§合作类型
Accommodation partner§Đối tác lưu trú§숙박 파트너§Partenaire hébergement§Партнёр по размещению§住宿合作伙伴
Travel agency / affiliate§Đại lý / cộng tác viên§여행사 / 제휴§Agence / affiliation§Турагентство / партнёрская программа§旅行社 / 联盟伙伴
Experience provider§Đối tác trải nghiệm§체험 제공자§Prestataire d’expériences§Организатор впечатлений§体验服务商
Other partnership§Hợp tác khác§기타 파트너십§Autre partenariat§Другой вид партнёрства§其他合作
Tell us about your proposal§Giới thiệu đề xuất hợp tác§제안을 알려주세요§Parlez-nous de votre projet§Расскажите о вашем предложении§介绍您的合作提案
Send via WhatsApp§Gửi qua WhatsApp§WhatsApp으로 보내기§Envoyer via WhatsApp§Отправить через WhatsApp§通过 WhatsApp 发送
Your message opens in WhatsApp for you to review and send.§Nội dung sẽ mở trong WhatsApp để bạn kiểm tra và gửi.§WhatsApp에서 메시지를 확인하고 보내세요.§Votre message s’ouvrira dans WhatsApp pour vérification et envoi.§Сообщение откроется в WhatsApp для проверки и отправки.§消息将在 WhatsApp 中打开，供您核对并发送。
Close§Đóng§닫기§Fermer§Закрыть§关闭
Contact us§Liên hệ§문의하기§Contact§Связаться§联系我们
Menu§Menu§메뉴§Menu§Меню§菜单
Find your next home§Tìm ngôi nhà tiếp theo của bạn§다음 숙소를 찾아보세요§Trouvez votre prochain chez-vous§Найдите свой новый дом§寻找您的下一个家
Make work feel good§Làm việc theo cách bạn thích§기분 좋은 업무 공간§Travaillez avec plaisir§Работайте с удовольствием§让工作更舒适
Discover beyond your stay§Khám phá nhiều hơn kỳ nghỉ§숙박 그 이상의 발견§Découvrez au-delà du séjour§Откройте больше, чем отдых§探索住宿之外的精彩
Find a stay in Da Nang, Hoi An or Ho Chi Minh City.§Tìm nơi lưu trú tại Đà Nẵng, Hội An hoặc TP. Hồ Chí Minh.§다낭, 호이안 또는 호찌민시에서 숙소를 찾아보세요.§Trouvez un séjour à Da Nang, Hoi An ou Hô Chi Minh-Ville.§Найдите жильё в Дананге, Хойане или Хошимине.§在岘港、会安或胡志明市寻找住宿。
Flexible spaces for work and connection.§Không gian linh hoạt để làm việc và kết nối.§업무와 교류를 위한 유연한 공간.§Espaces flexibles pour travailler et échanger.§Гибкие пространства для работы и общения.§灵活的工作与社交空间。
Authentic small-group experiences in Hoi An.§Trải nghiệm nhóm nhỏ chân thực tại Hội An.§호이안 소그룹 현지 체험.§Expériences authentiques en petits groupes à Hoi An.§Аутентичные экскурсии в малых группах в Хойане.§会安地道小团体验。
LIVE LIKE A LOCAL§SỐNG NHƯ NGƯỜI BẢN ĐỊA§현지인처럼 살아보기§VIVEZ COMME UN LOCAL§ЖИВИТЕ КАК МЕСТНЫЕ§像当地人一样生活
Make yourself at home.§Cảm thấy như đang ở nhà.§내 집처럼 편안하게.§Faites comme chez vous.§Чувствуйте себя как дома.§宾至如归。
Thoughtful apartments, flexible workdays and authentic local experiences. Stay a little longer in Vietnam.§Căn hộ tiện nghi, không gian làm việc linh hoạt và trải nghiệm bản địa chân thực. Hãy ở Việt Nam lâu hơn một chút.§편안한 아파트, 유연한 업무 공간, 진정한 현지 체험. 베트남에서 조금 더 머물러 보세요.§Appartements soignés, travail flexible et expériences locales authentiques. Prolongez votre séjour au Vietnam.§Уютные апартаменты, гибкая работа и подлинные местные впечатления. Останьтесь во Вьетнаме подольше.§用心设计的公寓、灵活办公与地道体验。在越南多停留一会儿。
A place to settle in. A community to connect with. A new city to call your own.§Một nơi để an cư, một cộng đồng để kết nối, một thành phố để gọi là nhà.§머물 공간, 함께할 커뮤니티, 나만의 새 도시.§Un lieu où s’installer, une communauté où se retrouver, une ville à apprivoiser.§Место для жизни, сообщество для общения, новый город, который станет родным.§安顿身心的居所、建立联系的社区、属于您的新城市。
Explore stays§Khám phá lưu trú§숙소 둘러보기§Explorer les séjours§Посмотреть жильё§探索住宿
Discover experiences§Khám phá trải nghiệm§체험 둘러보기§Découvrir les expériences§Открыть впечатления§探索体验
Flexible stays§Lưu trú linh hoạt§유연한 숙박§Séjours flexibles§Гибкие условия§灵活住宿
Local connection§Kết nối bản địa§현지 교류§Lien local§Связь с местными§本地连接
Destination§Điểm đến§목적지§Destination§Направление§目的地
Anywhere§Mọi nơi§어디든§Partout§Везде§不限地点
Check-in§Nhận phòng§체크인§Arrivée§Заезд§入住
Check-out§Trả phòng§체크아웃§Départ§Выезд§退房
From§Từ§부터§À partir de§С§起
To§Đến§까지§À§До§至
Guests§Khách§인원§Voyageurs§Гости§人数
guest§khách§명§voyageur§гость§位
guests§khách§명§voyageurs§гостей§位
Search§Tìm kiếm§검색§Rechercher§Поиск§搜索
YOUR COLLECTION§BỘ SƯU TẬP§나의 컬렉션§VOTRE COLLECTION§ВАША КОЛЛЕКЦИЯ§您的收藏
STAY WITH US§LƯU TRÚ CÙNG CHÚNG TÔI§함께 머물기§SÉJOURNEZ CHEZ NOUS§ОСТАНОВИТЕСЬ У НАС§与我们同住
Your saved favourites§Danh sách yêu thích§저장한 즐겨찾기§Vos favoris§Ваше избранное§您的收藏
Keep the places you love in one spot.§Lưu những nơi bạn yêu thích tại một chỗ.§마음에 드는 장소를 한곳에 모아보세요.§Gardez vos lieux préférés au même endroit.§Сохраните любимые места в одном списке.§将喜爱的地点集中收藏。
Filters§Bộ lọc§필터§Filtres§Фильтры§筛选
Minimum bedrooms§Số phòng ngủ tối thiểu§최소 침실 수§Nombre minimal de chambres§Минимум спален§最少卧室数
Any§Bất kỳ§무관§Toutes§Любое§不限
Clear filters§Xóa bộ lọc§필터 초기화§Réinitialiser§Сбросить фильтры§清除筛选
All stays§Tất cả nơi lưu trú§모든 숙소§Tous les séjours§Всё жильё§所有住宿
Near the beach§Gần biển§해변 근처§Près de la plage§У пляжа§靠近海滩
Balcony§Ban công§발코니§Balcon§Балкон§阳台
Weekly stays§Lưu trú theo tuần§주간 숙박§Séjour à la semaine§Недельное проживание§周租
For families§Cho gia đình§가족 여행§Pour les familles§Для семей§适合家庭
All workspaces§Tất cả không gian làm việc§모든 업무 공간§Tous les espaces§Все рабочие места§所有办公空间
Work remotely§Làm việc từ xa§원격 근무§Télétravail§Удалённая работа§远程办公
All experiences§Tất cả trải nghiệm§모든 체험§Toutes les expériences§Все впечатления§所有体验
Culture§Văn hóa§문화§Culture§Культура§文化
Food & craft§Ẩm thực & thủ công§음식 및 공예§Cuisine et artisanat§Еда и ремёсла§美食与手工艺
Outdoor & nature§Thiên nhiên & ngoài trời§야외 및 자연§Plein air et nature§Природа и активный отдых§户外与自然
Night experiences§Trải nghiệm ban đêm§야간 체험§Expériences nocturnes§Вечерние впечатления§夜间体验
Wellness§Sức khỏe & thư giãn§웰니스§Bien-être§Оздоровление§康养
matching options§kết quả phù hợp§검색 결과§options correspondantes§подходящих вариантов§个匹配选项
Dates and rates are subject to confirmation; this is not a live availability check.§Ngày và giá cần xác nhận; đây không phải kiểm tra phòng trống trực tiếp.§날짜와 요금은 확인이 필요하며 실시간 예약 가능 여부는 아닙니다.§Dates et tarifs à confirmer ; il ne s’agit pas de disponibilités en temps réel.§Даты и цены уточняются; это не проверка наличия в реальном времени.§日期与价格需确认；这不是实时房态查询。
Showing the initial catalog while updates are temporarily unavailable.§Đang hiển thị danh mục ban đầu do cập nhật tạm gián đoạn.§업데이트 일시 중단으로 초기 목록을 표시합니다.§Catalogue initial affiché, mises à jour temporairement indisponibles.§Исходный каталог: обновления временно недоступны.§更新暂时不可用，正在显示初始目录。
Check-out must be after check-in.§Ngày trả phải sau ngày nhận.§체크아웃은 체크인 이후여야 합니다.§Le départ doit être après l’arrivée.§Выезд должен быть после заезда.§退房日期必须晚于入住日期。
Photos coming soon§Ảnh sẽ cập nhật sớm§사진 준비 중§Photos à venir§Фото скоро появятся§图片即将更新
Destination illustration§Ảnh minh họa điểm đến§여행지 참고 이미지§Illustration de la destination§Фото для иллюстрации места§目的地示意图
Enquire for room options§Hỏi các lựa chọn phòng§객실 옵션 문의§Demander les options de chambre§Уточнить варианты жилья§咨询房型
Hotel room§Phòng khách sạn§호텔 객실§Chambre d’hôtel§Номер в отеле§酒店客房
Coming soon§Sắp ra mắt§출시 예정§Bientôt disponible§Скоро открытие§即将推出
Concept illustration§Ảnh minh họa ý tưởng§콘셉트 이미지§Illustration du concept§Иллюстрация концепции§概念示意图
Contact for launch updates§Liên hệ để biết lịch ra mắt§오픈 일정 문의§Contactez-nous pour l’ouverture§Узнать об открытии§咨询开放信息
Coffee, tea & water§Cà phê, trà và nước§커피, 차, 물§Café, thé et eau§Кофе, чай и вода§咖啡、茶和饮用水
Queen bed§Giường queen§퀸 침대§Lit queen-size§Кровать queen-size§大床
Two double beds§Hai giường đôi§더블 침대 2개§Deux lits doubles§Две двуспальные кровати§两张双人床
Bathtub§Bồn tắm§욕조§Baignoire§Ванна§浴缸
Private bathroom§Phòng tắm riêng§전용 욕실§Salle de bain privée§Отдельная ванная§独立浴室
Free Wi-Fi§Wi-Fi miễn phí§무료 Wi-Fi§Wi-Fi gratuit§Бесплатный Wi-Fi§免费无线网络
Hotel rooms and serviced apartments for short and longer stays.§Phòng khách sạn và căn hộ dịch vụ cho lưu trú ngắn hoặc dài ngày.§단기 및 장기 숙박을 위한 호텔 객실과 서비스 아파트.§Chambres d’hôtel et appartements avec services pour courts ou longs séjours.§Номера и апартаменты с обслуживанием для кратких и длительных поездок.§适合短住与长住的酒店客房和服务式公寓
Studio§Studio§스튜디오§Studio§Студия§开间
bedroom§phòng ngủ§침실§chambre§спальня§间卧室
bedrooms§phòng ngủ§침실§chambres§спальни§间卧室
Up to§Tối đa§최대§Jusqu’à§До§最多
Guided tour§Tour có hướng dẫn§가이드 투어§Visite guidée§Экскурсия с гидом§导览游
hours§giờ§시간§heures§часа§小时
Enquire for your group§Hỏi cho nhóm của bạn§그룹 문의§Demander pour votre groupe§Запрос для группы§团队咨询
Request rates§Hỏi giá§요금 문의§Demander un tarif§Уточнить цену§咨询价格
View details§Xem chi tiết§상세 보기§Voir les détails§Подробнее§查看详情
Nothing saved yet§Chưa có mục yêu thích§저장한 항목이 없습니다§Aucun favori§Пока нет избранного§尚无收藏
No matching options§Không có kết quả phù hợp§일치하는 결과 없음§Aucun résultat§Нет подходящих вариантов§无匹配选项
Tap the heart on an apartment or experience to save it.§Nhấn trái tim để lưu căn hộ hoặc trải nghiệm.§하트를 눌러 숙소나 체험을 저장하세요.§Touchez le cœur pour enregistrer un logement ou une expérience.§Нажмите на сердечко, чтобы сохранить жильё или экскурсию.§点击爱心收藏公寓或体验。
Try a different destination, category or guest count.§Thử điểm đến, danh mục hoặc số khách khác.§다른 목적지, 카테고리 또는 인원을 선택해 보세요.§Essayez une autre destination, catégorie ou taille de groupe.§Попробуйте другое направление, категорию или число гостей.§尝试其他目的地、类别或人数。
Explore all§Xem tất cả§모두 둘러보기§Tout explorer§Посмотреть всё§查看全部
The Jlivin way§Phong cách Jlivin§Jlivin의 방식§L’esprit Jlivin§Стиль Jlivin§Jlivin 的生活方式
Stay your way.§Lưu trú theo cách của bạn.§나만의 방식으로 머물기.§Séjournez à votre façon.§Живите по-своему.§按自己的方式入住。
Serviced apartments for short and longer stays.§Căn hộ dịch vụ cho kỳ nghỉ ngắn và dài ngày.§단기 및 장기 숙박을 위한 서비스 아파트.§Appartements avec services pour courts et longs séjours.§Апартаменты с сервисом для коротких и долгих поездок.§适合短住与长住的服务式公寓。
Explore apartments§Khám phá căn hộ§아파트 둘러보기§Explorer les appartements§Посмотреть апартаменты§探索公寓
Work, coffee and connection in one place.§Làm việc, cà phê và kết nối tại cùng một nơi.§업무, 커피, 교류를 한곳에서.§Travail, café et rencontres au même endroit.§Работа, кофе и общение в одном месте.§工作、咖啡与社交汇聚一处。
Discover planned workspaces§Khám phá không gian làm việc sắp ra mắt§준비 중인 업무 공간 둘러보기§Découvrir les espaces en projet§Узнать о будущих пространствах§探索即将推出的办公空间
Local culture, food, adventure and wellbeing.§Văn hóa, ẩm thực, phiêu lưu và thư giãn bản địa.§현지 문화, 음식, 모험과 웰니스.§Culture locale, cuisine, aventure et bien-être.§Местная культура, кухня, приключения и отдых.§本地文化、美食、探险与康养。
Staying for a week? A month?§Ở một tuần? Một tháng?§일주일? 한 달?§Une semaine ? Un mois ?§На неделю? На месяц?§住一周？还是一个月？
Tell us what you need and we'll help you find a place that feels right.§Hãy chia sẻ nhu cầu và chúng tôi sẽ giúp bạn tìm nơi phù hợp.§필요한 사항을 알려주시면 알맞은 숙소를 찾아드립니다.§Dites-nous ce dont vous avez besoin, nous trouverons le lieu idéal.§Расскажите о ваших пожеланиях, и мы подберём подходящее место.§告诉我们您的需求，我们将帮您找到合适的居所。
Chat with our team§Trò chuyện với đội ngũ§팀과 상담하기§Discuter avec notre équipe§Связаться с командой§联系我们的团队
Stay. Work. Experience Vietnam.§Sống. Làm việc. Trải nghiệm Việt Nam.§베트남에서 머물고, 일하고, 체험하세요.§Séjournez. Travaillez. Vivez le Vietnam.§Живите. Работайте. Откройте Вьетнам.§住宿、工作、体验越南。
Explore§Khám phá§둘러보기§Explorer§Исследовать§探索
Get in touch§Liên hệ§연락처§Contactez-nous§Контакты§联系
Follow us§Theo dõi chúng tôi§팔로우하기§Suivez-nous§Подписывайтесь§关注我们
Let's connect§Hãy kết nối§연락하기§Restons en contact§Будем на связи§保持联系
What to expect§Tiện ích & trải nghiệm§제공 사항§Ce qui vous attend§Что вас ждёт§服务与体验
Room options and capacity to be confirmed§Hạng phòng và sức chứa cần xác nhận§객실 유형과 정원 확인 필요§Options et capacité à confirmer§Типы номеров и вместимость уточняются§房型与入住人数待确认
Request your personalised rate§Yêu cầu báo giá riêng§맞춤 요금 문의§Demandez votre tarif personnalisé§Запросить индивидуальную цену§咨询专属价格
GetYourGuide reference price. Check live dates and rates on the booking page.§Giá tham khảo GetYourGuide. Xem ngày và giá hiện tại tại trang đặt tour.§GetYourGuide 참고 가격입니다. 예약 페이지에서 최신 일자와 요금을 확인하세요.§Tarif indicatif GetYourGuide. Vérifiez les dates et prix sur la page de réservation.§Справочная цена GetYourGuide. Актуальные даты и цены на странице бронирования.§GetYourGuide 参考价格。请在预订页面查看实时日期与价格。
Availability and pricing confirmed by our team.§Tình trạng chỗ và giá do đội ngũ xác nhận.§예약 가능 여부와 요금은 담당자가 확인합니다.§Disponibilités et tarifs confirmés par notre équipe.§Наличие и цена подтверждаются нашей командой.§房态与价格由我们的团队确认。
Book on GetYourGuide§Đặt trên GetYourGuide§GetYourGuide에서 예약§Réserver sur GetYourGuide§Бронировать на GetYourGuide§在 GetYourGuide 预订
Book with your host for a better price§Đặt với nhân viên của bạn để có giá tốt hơn§담당 직원에게 직접 예약하고 더 좋은 가격을 받으세요§Réservez auprès de votre interlocuteur pour un meilleur tarif§Бронируйте через вашего представителя по более выгодной цене§联系您的专属工作人员预订，享受更优惠的价格
Enquire now§Gửi yêu cầu§지금 문의§Demander maintenant§Отправить запрос§立即咨询
Da Nang§Đà Nẵng§다낭§Da Nang§Дананг§岘港
Hoi An§Hội An§호이안§Hoi An§Хойан§会安
Ho Chi Minh City§TP. Hồ Chí Minh§호찌민시§Hô Chi Minh-Ville§Хошимин§胡志明市
Vietnam§Việt Nam§베트남§Vietnam§Вьетнам§越南
per person§/ người§1인당§/ personne§/ чел.§/ 人
Private kitchen§Bếp riêng§전용 주방§Cuisine privée§Отдельная кухня§独立厨房
Separate living area§Khu sinh hoạt riêng§별도 거실§Salon séparé§Отдельная гостиная§独立客厅
Air conditioning§Điều hòa§에어컨§Climatisation§Кондиционер§空调
Living area§Khu sinh hoạt§거실§Espace salon§Гостиная§起居区
Separate bedroom§Phòng ngủ riêng§별도 침실§Chambre séparée§Отдельная спальня§独立卧室
Two bedrooms§Hai phòng ngủ§침실 2개§Deux chambres§Две спальни§两间卧室
Serviced apartment§Căn hộ dịch vụ§서비스 아파트§Appartement avec services§Апартаменты с сервисом§服务式公寓
Flexible stay enquiry§Hỏi lưu trú linh hoạt§유연한 숙박 문의§Demande de séjour flexible§Гибкие условия по запросу§灵活住宿咨询
Terrace§Sân hiên§테라스§Terrasse§Терраса§露台
Kitchenette§Bếp nhỏ§간이 주방§Kitchenette§Мини-кухня§小厨房
Family studio§Studio gia đình§가족 스튜디오§Studio familial§Семейная студия§家庭开间
City view§Hướng thành phố§시티뷰§Vue sur la ville§Вид на город§城市景观
Pool view§Hướng hồ bơi§수영장 전망§Vue sur la piscine§Вид на бассейн§泳池景观
Coworking concept§Không gian coworking dự kiến§코워킹 공간 기획§Concept de coworking§Концепция коворкинга§共享办公概念
Coffee & brunch§Cà phê & brunch§커피 및 브런치§Café et brunch§Кофе и бранч§咖啡与早午餐
Community§Cộng đồng§커뮤니티§Communauté§Сообщество§社区
Approximately 10 km of mostly flat cycling§Đạp xe khoảng 10 km đường khá bằng phẳng§약 10km의 평탄한 자전거 코스§Env. 10 km de vélo sur terrain plat§Около 10 км на велосипеде по равнине§约10公里平坦骑行
Bicycle and helmet§Xe đạp và mũ bảo hiểm§자전거와 헬멧§Vélo et casque§Велосипед и шлем§自行车与头盔
English-speaking guide§Hướng dẫn viên tiếng Anh§영어 가이드§Guide anglophone§Англоязычный гид§英语导游
Hotel pickup and drop-off§Đón và trả tại khách sạn§호텔 왕복 픽업§Transfert aller-retour hôtel§Трансфер из отеля и обратно§酒店接送
Small group, up to 15§Nhóm nhỏ tối đa 15 khách§최대 15명 소그룹§Petit groupe, 15 max.§Малая группа, до 15§小团最多15人
8+ local dishes and drinks§8+ món ăn và đồ uống địa phương§현지 음식과 음료 8가지 이상§8+ plats et boissons locaux§8+ местных блюд и напитков§8种以上本地美食与饮品
Lantern release§Thả đèn hoa đăng§연등 띄우기§Lâcher de lanternes§Запуск фонариков§放河灯
One-way pickup§Đón một chiều§편도 픽업§Prise en charge aller simple§Трансфер в одну сторону§单程接送
Farming tools and activities§Dụng cụ và hoạt động nông nghiệp§농기구 및 농사 체험§Outils et activités agricoles§Сельхозинвентарь и занятия§农具与农事活动
Food and drinks§Đồ ăn và uống§음식 및 음료§Repas et boissons§Еда и напитки§餐饮
Pagoda and heritage visits§Thăm chùa và di sản§사찰 및 유산 방문§Visites de pagode et patrimoine§Посещение пагоды и памятников§参观寺庙与遗产
Reclaimed-wood workshop§Xưởng gỗ tái chế§재생 목재 공방§Atelier de bois récupéré§Мастерская переработанной древесины§再生木工坊
Entrance tickets to major attractions§Vé vào các điểm tham quan chính§주요 명소 입장권§Billets des principales attractions§Входные билеты в основные места§主要景点门票
Tea or refreshment§Trà hoặc giải khát§차 또는 음료§Thé ou rafraîchissement§Чай или напиток§茶或饮品
Local craft discovery§Khám phá thủ công bản địa§현지 공예 체험§Découverte de l’artisanat§Знакомство с ремёслами§探索本地手工艺
Lantern workshop and materials§Lớp làm đèn lồng và nguyên liệu§등 만들기 공방 및 재료§Atelier et matériel de lanternes§Мастер-класс и материалы фонариков§灯笼工坊与材料
Cao Lau dinner§Bữa tối cao lầu§까오러우 저녁 식사§Dîner Cao Lau§Ужин с каолау§高楼面晚餐
Riverside fresh juice§Nước ép bên sông§강변 생과일주스§Jus frais au bord de l’eau§Свежий сок у реки§河畔鲜果汁
Boat ride and candle lantern§Đi thuyền và thả hoa đăng§보트 타기 및 연등§Balade en bateau et lanterne§Катание на лодке и фонарик§乘船与放河灯
English-speaking host§Người dẫn trải nghiệm tiếng Anh§영어 진행자§Hôte anglophone§Англоязычный ведущий§英语接待员
Transport to and from Thanh Ha§Đưa đón đến và về từ Thanh Hà§탄하 왕복 교통§Transport aller-retour Thanh Ha§Трансфер до Тханьха и обратно§Thanh Ha 往返交通
Pottery-wheel experience§Trải nghiệm bàn xoay gốm§물레 체험§Initiation au tour de potier§Работа на гончарном круге§陶轮体验
Folk-art materials§Nguyên liệu nghệ thuật dân gian§민속 공예 재료§Matériel d’art populaire§Материалы народного творчества§民间艺术材料
Entrance tickets§Vé vào cửa§입장권§Billets d’entrée§Входные билеты§门票
Vietnamese coffee class§Lớp cà phê Việt Nam§베트남 커피 수업§Atelier de café vietnamien§Мастер-класс вьетнамского кофе§越南咖啡课程
Farm activities§Hoạt động nông trại§농장 체험§Activités à la ferme§Занятия на ферме§农场活动
Water buffalo experience§Trải nghiệm cùng trâu nước§물소 체험§Expérience avec les buffles§Знакомство с буйволами§水牛体验
`;
const dictionary=Object.fromEntries(rows.trim().split("\n").map(row=>{const [key,...v]=row.split("§");return [key,v]}));
const idx=(locale:Locale)=>languages.findIndex(x=>x.code===locale)-1;
export const tr=(locale:Locale,key:string)=>locale==="en"?key:dictionary[key.replace(/\n/g," ")]?.[idx(locale)]||key;
export const locationText=(locale:Locale,value:string)=>tr(locale,value);
export function priceText(locale:Locale,value:string){const m=value.match(/^From (\$[\d,.]+) \/ person$/);return m?tr(locale,"From")+" "+m[1]+" "+tr(locale,"per person"):value}
export function durationText(locale:Locale,value:string){return value.replace(/hours?$/,tr(locale,"hours"))}

/* The original product names and descriptions remain the source of truth.
   Default localizations are used only when that source has not been edited. */
const titleRows=`
dn1-deluxe-double§Phòng Deluxe giường đôi§디럭스 더블룸§Chambre double Deluxe§Двухместный номер Deluxe§豪华双人房
dn1-family-suite-bathtub§Suite gia đình có bồn tắm§욕조가 있는 패밀리 스위트§Suite familiale avec baignoire§Семейный люкс с ванной§带浴缸的家庭套房
dn7-balcony§Căn hộ 1 phòng ngủ có ban công§발코니가 있는 침실 1개 아파트§Appartement une chambre avec balcon§Апартаменты с одной спальней и балконом§一卧室阳台公寓
dn7-one-bed§Căn hộ 1 phòng ngủ có cửa sổ§창문이 있는 침실 1개 아파트§Appartement une chambre avec fenêtre§Апартаменты с одной спальней и окном§带窗户的一卧室公寓
ha8-an-bang§Studio sân hiên§테라스 스튜디오§Studio avec terrasse§Студия с террасой§露台开间
ha8-balcony-studio§Studio ban công§발코니 스튜디오§Studio avec balcon§Студия с балконом§阳台开间
ha8-balcony-family-studio§Studio gia đình ban công§발코니 가족 스튜디오§Studio familial avec balcon§Семейная студия с балконом§家庭阳台开间
hcm-airport§Căn hộ 1 phòng ngủ hướng thành phố§도시 전망 침실 1개 아파트§Appartement une chambre avec vue sur la ville§Апартаменты с одной спальней и видом на город§城市景观一卧室公寓
hcm-airport-pool§Căn hộ 1 phòng ngủ hướng hồ bơi§수영장 전망 침실 1개 아파트§Appartement une chambre avec vue sur la piscine§Апартаменты с одной спальней и видом на бассейн§泳池景观一卧室公寓
jwork§Coworking & cà phê§코워킹 & 커피§Coworking et café§Коворкинг и кофе§共享办公与咖啡
gyg-1165977§Đạp xe khám phá làng nghề Hội An§호이안 시골 공예 마을 자전거 투어§Balade à vélo dans les villages artisanaux de Hoi An§Велотур по ремесленным деревням Хойана§会安乡村手工艺村骑行游
gyg-1164089§Dạo phố đèn lồng và ẩm thực Hội An§호이안 등불 골목 미식 산책§Balade gourmande dans les ruelles aux lanternes§Гастропрогулка по фонарным улочкам Хойана§会安灯笼小巷美食漫步
gyg-1203012§Trà Quế – Khám phá làng rau§짜꾸에 마을 투어§Découverte du village de Tra Que§Экскурсия в деревню Трачкуэ§茶桂村探索之旅
gyg-1179552§Dạo bộ khám phá phố cổ Hội An§호이안 고도 소그룹 도보 투어§Promenade intimiste dans la vieille ville de Hoi An§Пешая экскурсия по старому Хойану§会安古城深度步行游
gyg-1201434§Làm đèn lồng và thả hoa đăng§등 만들기와 강변 연등 체험§Fabrication de lanternes et rituel sur la rivière§Изготовление фонариков и речной ритуал§灯笼制作与河灯仪式
gyg-1206466§Làng gốm Thanh Hà 500 năm ven sông§500년 전통 탄하 도자기 마을§Thanh Ha, village de potiers depuis 500 ans§Тханьха: 500-летняя деревня гончаров§Thanh Ha 五百年陶艺村
gyg-1244204§Nông trại, cà phê và làm đèn lồng Hội An§호이안 농장, 커피와 등 만들기§Ferme, café et fabrication de lanternes à Hoi An§Ферма, кофе и фонарики в Хойане§会安农场、咖啡与灯笼制作
`;
const descRows=`
dn1-deluxe-double§Phòng khách sạn ấm cúng với giường queen tại An Thượng, nơi nghỉ ngơi thoải mái sau khi khám phá Đà Nẵng.§안트엉의 퀸 침대가 있는 아늑한 호텔 객실에서 다낭 여행 후 편안하게 쉬세요.§Une chambre accueillante avec un lit queen-size à An Thuong, idéale pour se détendre après avoir découvert Da Nang.§Уютный номер с кроватью queen-size в Антхыонге для отдыха после знакомства с Данангом.§安上温馨酒店客房配有大床，适合探索岘港后放松休息。
dn1-family-suite-bathtub§Suite gia đình tại An Thượng có hai giường đôi và bồn tắm để thư giãn sau một ngày ở biển.§안트엉의 더블 침대 2개와 욕조가 있는 패밀리 스위트로 해변에서 하루를 보낸 후 휴식을 즐기세요.§Suite familiale à An Thuong avec deux lits doubles et une baignoire pour se détendre après une journée à la plage.§Семейный люкс в Антхыонге с двумя двуспальными кроватями и ванной для отдыха после пляжа.§安上家庭套房配有两张双人床和浴缸，适合海边游玩后放松。
dn7-balcony§Tận hưởng nhịp sống chậm tại An Thượng. Phòng ngủ riêng, phòng khách, bếp và ban công cho bạn không gian thư giãn sau một ngày ở biển hoặc làm việc từ xa.§안트엉에서 여유로운 일상을 보내세요. 별도 침실, 거실, 주방과 발코니가 해변이나 원격 근무 후 휴식을 제공합니다.§Ralentissez à An Thuong. Chambre séparée, salon, cuisine et balcon permettent de se détendre après une journée à la plage ou de télétravail.§Наслаждайтесь спокойным ритмом Антхыонга. Отдельная спальня, гостиная, кухня и балкон для отдыха после пляжа или работы.§在安上享受慢生活。独立卧室、客厅、厨房与阳台，让您在海边游玩或远程工作后放松。
dn7-one-bed§Căn hộ một phòng ngủ thoải mái, linh hoạt như ở nhà. Tự chuẩn bị bữa sáng và khám phá khu phố.§편안한 침실 1개 아파트에서 자유롭게 아침을 준비하고 동네를 둘러보세요.§Appartement confortable d’une chambre, idéal pour profiter de son propre espace, préparer le petit-déjeuner et explorer le quartier.§Уютные апартаменты с одной спальней: готовьте завтрак, исследуйте район и возвращайтесь домой.§舒适的一卧室公寓，享受自主空间，准备早餐并探索周边街区。
ha8-an-bang§Studio ấm áp với sân hiên riêng và bếp nhỏ. Thưởng thức cà phê trước khi khám phá biển An Bàng và Hội An.§전용 테라스와 간이 주방이 있는 따뜻한 스튜디오. 커피 한 잔 후 안방 해변과 호이안을 둘러보세요.§Studio chaleureux avec terrasse privée et kitchenette. Savourez un café avant de découvrir An Bang et Hoi An.§Уютная студия с собственной террасой и мини-кухней. Выпейте кофе перед прогулкой по Анбангу и Хойану.§温馨的开间带私人露台与小厨房，喝杯咖啡后探索安邦海滩和会安。
ha8-balcony-studio§Studio thư giãn với ban công và bếp nhỏ, phù hợp kỳ nghỉ biển hoặc lưu trú dài ngày ở Hội An.§발코니와 간이 주방을 갖춘 스튜디오로 해변 휴가와 호이안 장기 체류에 적합합니다.§Studio détente avec balcon et kitchenette, idéal pour un séjour en bord de mer ou prolongé à Hoi An.§Студия с балконом и мини-кухней для отдыха у моря или длительного проживания в Хойане.§带阳台与小厨房的开间，适合海滨度假或会安长住。
ha8-balcony-family-studio§Studio gia đình rộng rãi với ban công và không gian linh hoạt để thư giãn cùng nhau sau một ngày ở biển.§발코니와 여유로운 공간을 갖춘 가족 스튜디오에서 해변 여행 후 함께 쉬어 보세요.§Studio familial spacieux, avec balcon et espace flexible pour se retrouver après la plage.§Просторная семейная студия с балконом для совместного отдыха после пляжа.§宽敞的家庭开间带阳台和灵活空间，适合海滩游玩后全家放松。
hcm-airport§Căn hộ một phòng ngủ có ban công hướng thành phố gần sân bay Tân Sơn Nhất, với bếp và khu sinh hoạt riêng.§떤선녓 공항 근처 시티뷰 발코니와 주방, 거실을 갖춘 침실 1개 아파트입니다.§Appartement une chambre près de Tan Son Nhat, avec balcon vue ville, cuisine et salon privés.§Апартаменты с одной спальней у аэропорта Таншоннят, балконом с видом на город, кухней и гостиной.§新山一机场附近一卧室公寓，带城市景观阳台、私人厨房与客厅。
hcm-airport-pool§Căn hộ một phòng ngủ gần sân bay Tân Sơn Nhất, có ban công hướng hồ bơi, bếp và khu sinh hoạt riêng.§떤선녓 공항 근처 수영장 전망 발코니, 주방과 거실이 있는 침실 1개 아파트입니다.§Appartement une chambre près de Tan Son Nhat, avec balcon vue piscine, cuisine et salon.§Апартаменты с одной спальней у аэропорта Таншоннят, балконом с видом на бассейн, кухней и гостиной.§新山一机场附近一卧室公寓，带泳池景观阳台、厨房与客厅。
jwork§Không gian coworking dự kiến với bàn làm việc chung và quầy cà phê, trà, nước. Sắp ra mắt.§공용 책상과 커피, 차, 물을 제공하는 코워킹 공간을 준비 중입니다. 출시 예정입니다.§Un espace de coworking prévu avec bureaux partagés et un comptoir de café, thé et eau. Bientôt disponible.§Планируемое пространство коворкинга с общими столами и стойкой кофе, чая и воды. Скоро открытие.§计划中的共享办公空间，设有共享办公桌及咖啡、茶、水吧台。即将推出。
gyg-1165977§Đạp xe qua ruộng lúa, sông và làng quê. Cùng hướng dẫn viên gặp nghệ nhân dệt chiếu, làm gỗ, làm mì và thăm nhà thờ tộc.§논과 강, 마을을 자전거로 지나며 가이드와 함께 돗자리 짜기, 목공, 국수 만들기, 사당을 체험합니다.§Pédalez entre rizières, rivières et villages. Avec un guide, découvrez le tissage de nattes, le bois, les nouilles et les temples ancestraux.§Проедьте по рисовым полям и деревням, познакомьтесь с мастерами циновок, дерева и лапши, посетите родовые храмы с гидом.§骑行穿越稻田、河流与村庄，在导游陪同下探访织席、木工、制面手艺人与宗祠。
gyg-1164089§Khám phá Hội An về đêm cùng hướng dẫn viên, ghé quán ăn gia đình và chợ đêm. Thử hơn tám món, uống trà và thả hoa đăng trên sông Hoài.§가이드와 함께 야간 호이안을 둘러보며 현지 식당과 야시장을 방문합니다. 8가지 이상 음식을 맛보고 차와 호아이강 연등을 즐기세요.§Explorez Hoi An de nuit avec un guide, les restaurants familiaux et le marché nocturne. Goûtez plus de huit plats, du thé et lâchez une lanterne sur la rivière Hoai.§Откройте ночной Хойан с гидом: семейные кафе, ночной рынок, более восьми блюд, чай и речной фонарик на Хоай.§与导游探索会安夜色、家庭餐馆和夜市，品尝八种以上美食与茶，在淮河放河灯。
gyg-1203012§Gặp nông dân Trà Quế, thử làm vườn và nếm nông sản. Thăm chùa Chúc Thánh, mộ Nguyễn Văn Điển và xưởng tái chế gỗ Củi Lũ.§짜꾸에 농부를 만나 농사 체험과 현지 농산물을 맛보세요. 쭉타인 사찰, 응우옌반디엔 묘와 재생 목재 공방을 방문합니다.§Rencontrez les agriculteurs de Tra Que, jardinez et goûtez les produits locaux, puis visitez la pagode Chuc Thanh, le tombeau Nguyen Van Dien et un atelier de bois récupéré.§Познакомьтесь с фермерами Трачкуэ, попробуйте огородничество и местные продукты. Посетите пагоду, гробницу Нгуен Ван Дьена и мастерскую переработанного дерева.§探访茶桂农民、体验种植并品尝农产，参观祝圣寺、阮文典墓与再生木工坊。
gyg-1179552§Khám phá kiến trúc, phong tục và câu chuyện phố cổ. Thăm nhà cổ, Chùa Cầu và hội quán, thưởng trà và làm thiệp thủ công.§가이드와 호이안 고도의 건축과 이야기를 만납니다. 고택, 일본교와 회관 방문, 차와 수제 카드 공예를 즐기세요.§Découvrez l’architecture et les traditions de la vieille ville, les maisons historiques, le pont japonais, les salles d’assemblée, le thé et les cartes artisanales.§Откройте архитектуру и традиции старого Хойана: исторические дома, Японский мост, залы собраний, чай и открытки ручной работы.§探索会安古城建筑与习俗，参观古宅、日本桥与会馆，品茶并体验手工贺卡。
gyg-1201434§Làm đèn lồng cùng nghệ nhân, tìm hiểu di sản, ăn cao lầu và uống nước ép bên sông. Kết thúc bằng đi thuyền và thả hoa đăng.§장인과 등불을 만들고 문화유산, 까오러우와 강변 주스를 즐긴 후 보트와 연등 체험으로 마무리합니다.§Fabriquez une lanterne avec un artisan, découvrez le patrimoine, savourez le Cao Lau et un jus au bord de l’eau. Terminez en bateau avec une lanterne flottante.§Сделайте фонарик с мастером, познакомьтесь с наследием, попробуйте каолау и сок у реки. Завершите вечер лодочной прогулкой и фонариком.§与手艺人制作灯笼，了解文化遗产，品尝高楼面与河畔果汁，乘船放河灯结束夜晚。
gyg-1206466§Đến Thanh Hà bằng thuyền hoặc ô tô, gặp nghệ nhân, thử nặn gốm trên bàn xoay và làm đồ dân gian. Thăm bảo tàng và công viên đất nung.§보트 또는 차량으로 탄하를 방문해 도예 장인을 만나고 물레와 민속 공예를 체험합니다. 도자기 박물관과 테라코타 공원을 둘러보세요.§Rejoignez Thanh Ha en bateau ou voiture, rencontrez les potiers, façonnez une pièce au tour et réalisez des objets d’art populaire. Visitez le musée et le parc de terre cuite.§Посетите Тханьха на лодке или машине, познакомьтесь с гончарами, попробуйте гончарный круг и народные поделки. Осмотрите музей и парк терракоты.§乘船或汽车前往 Thanh Ha，探访陶艺师，体验陶轮及民间手工艺，参观陶艺博物馆与陶土公园。
gyg-1244204§Khám phá nông trại, cách trồng giá đỗ và chăn vịt; học pha cà phê phin và làm đèn lồng. Lịch trình công bố có trải nghiệm cùng trâu nước.§콩나물 재배와 오리 농장을 체험하고 베트남 핀 커피와 등불 만들기를 배웁니다. 일정에는 물소 체험도 포함됩니다.§Découvrez la culture des pousses de soja, l’élevage de canards, le café vietnamien au phin et fabriquez une lanterne. Le programme annoncé inclut une expérience avec des buffles.§Познакомьтесь с выращиванием ростков и утиной фермой, приготовьте кофе фин и сделайте фонарик. В заявленной программе есть опыт с буйволами.§体验豆芽种植、养鸭，学习越南滴漏咖啡及灯笼制作。公布的行程还包含水牛体验。
`;
function keyed(rows:string){return Object.fromEntries(rows.trim().split("\n").map(s=>{const [k,...vs]=s.split("§");return [k,vs]}))}
const titles=keyed(titleRows), descriptions=keyed(descRows);
const notes={
 standard:["Xác nhận căn cụ thể, tiện ích và tình trạng chỗ với đội ngũ.","정확한 객실, 편의시설 및 예약 가능 여부는 문의해 주세요.","Confirmez la configuration, les équipements et la disponibilité auprès de notre équipe.","Уточните конкретный номер, удобства и наличие у нашей команды.","请联系团队确认具体房型、设施及房态。"],
 representative:["Ảnh mang tính đại diện; xác nhận bố trí, hướng nhìn và tiện ích thực tế.","대표 사진입니다. 실제 구조, 전망 및 시설은 확인이 필요합니다.","Photos représentatives ; confirmez la configuration, la vue et les équipements.","Фото для примера; уточните планировку, вид и удобства.","图片仅供参考，请确认实际布局、景观与设施。"],
 development:["Sắp ra mắt • Ảnh minh họa ý tưởng, không phải không gian đang hoạt động. Liên hệ để biết lịch ra mắt.","출시 예정 • 콘셉트 이미지이며 실제 운영 공간이 아닙니다. 오픈 일정을 문의하세요.","Bientôt disponible • Illustration du concept, pas un espace en activité. Contactez-nous pour l’ouverture.","Скоро открытие • Иллюстрация концепции, не действующее пространство. Узнайте о запуске.","即将推出 • 概念示意图，并非实际运营空间。请联系我们了解开放信息。"],
 tour:["Giá tham khảo GetYourGuide; xác nhận giá, ngày và dịch vụ trên trang đặt tour.","GetYourGuide 참고 요금이며 예약 페이지에서 최종 요금, 날짜 및 포함 사항을 확인하세요.","Tarif indicatif GetYourGuide ; confirmez dates, prix et prestations sur la page de réservation.","Справочная цена GetYourGuide; уточните даты, цену и программу на странице бронирования.","GetYourGuide 参考价格；请在预订页面确认价格、日期和包含项目。"],
 illustrative:["Ảnh minh họa địa điểm, không phải ảnh tour chính thức. ","여행지 참고 이미지이며 실제 투어 사진이 아닙니다. ","Image illustrative de la destination, non officielle. ","Фото места для иллюстрации, не фото тура. ","目的地示意图，非官方行程照片。"]
};
export function localizedListing(l:Listing, locale:Locale):Listing {
 if(locale==="en")return l;
 const original=initialContent.listings.find(x=>x.id===l.id);
 const override=l.translations?.[locale];
 const n=idx(locale);
 let note=l.note;
 if(original?.note===l.note){
   if(l.category==="experience")note=(l.note.startsWith("Illustrative")||l.note.startsWith("Destination photo:")?notes.illustrative[n]:"")+notes.tour[n];
   else if(l.category==="work")note=notes.development[n];
   else {
    const place=l.id==="dn7-balcony"?"DN7 · 133 Ba Huyen Thanh Quan":l.id.startsWith("dn8-")?"DN8 · An Thuong 20":l.id.startsWith("ha8-")?"HA8 · La Alba Beach Villa":l.id.startsWith("dn3-")?"DN3 · The Grace Smart Living An Thuong":l.id.startsWith("hcm-")?"18E Cong Hoa · S LIVIN Airport Apartment":l.note.split(" • ")[0];
    note=place+" • "+(l.note.toLowerCase().includes("representative")?notes.representative[n]:notes.standard[n]);
 }
 }
 return {...l,title:override?.title||(original?.title===l.title?titles[l.id]?.[n]:undefined)||l.title,description:override?.description||(original?.description===l.description?descriptions[l.id]?.[n]:undefined)||l.description,features:override?.features?.length?override.features:l.features.map(x=>tr(locale,x)),note:override?.note||note,location:locationText(locale,l.location),price:priceText(locale,l.price),duration:l.duration?durationText(locale,l.duration):undefined};
}
