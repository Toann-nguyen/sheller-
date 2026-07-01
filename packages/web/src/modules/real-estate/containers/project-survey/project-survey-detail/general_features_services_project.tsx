import { ProjectSurveyResultModel, ProjectSurveyResultStructureModel, PropsFloorMapModel, PropsFloorModel, PropsRoomModel, PropsRoomSettingModel, PropsRoomUniqueModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LocationOnTheMapDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/location-on-the-map-detail";
import { FloorMapProject } from "src/modules/real-estate/containers/project-survey/project-survey-detail/floor-map-project";
import { CheckBox } from "web-components";
import { CreateProjectListCategories } from "../../project-real-estate/create-project/create-project-list-categories";
import { FeaturesProjectContainer } from "./features-project-container";
import { LimitationProjectContainer } from "./limitation-project-container";
import { ServiceProjectContainer } from "./service-project-container";

interface IProps {
  isUpdate?: boolean;
  data: ProjectSurveyResultModel;
  checkShowContent: (key: string) => boolean;
}

export const GeneralFeaturesServicesProject = observer(({ isUpdate, data, checkShowContent }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  const onSelectCategories = (id: number) => {
    if (data) {
      if (data.category_ids?.includes(id)) {
        data.category_ids = data.category_ids.filter(it => it !== id)
      } else {
        data.category_ids?.push(id)
      }
    }
  }

  function mergeObjects(items: PropsRoomSettingModel[]): PropsRoomSettingModel[] {
    const merged = items.reduce((acc: PropsRoomSettingModel[], current) => {
      // Kiểm tra xem đã có phần tử nào có cùng id_category và id_type trong acc chưa
      const existingItem = acc.find(
        item => item.room_category_id === current.room_category_id && item.room_type_id === current.room_type_id
      );
      if (existingItem) {
        // Nếu tồn tại, có thể xử lý thêm các thuộc tính khác nếu cần (như cộng dồn)
      } else {
        // Nếu chưa tồn tại, thêm đối tượng vào mảng acc
        acc.push(current);
      }

      return acc;
    }, []);

    return merged;
  }

  function mergeObjectsRooms(items: PropsRoomModel[]): PropsRoomModel[] {
    console.log("ITEMMM", items)
    const merged = items.reduce((acc: PropsRoomModel[], current) => {
      const existingItem = acc.find(
        item => item.room_category_id === current.room_category_id && item.room_type_id === current.room_type_id && item.floor_id === current.floor_id
      );
      if (existingItem) {
        // Nếu tồn tại, có thể xử lý thêm các thuộc tính khác nếu cần (như cộng dồn)
      } else {
        // Nếu chưa tồn tại, thêm đối tượng vào mảng acc
        acc.push(current);
      }

      return acc;
    }, []);

    return merged;
  }

  const convertStructureModelToFloorMap = (data: ProjectSurveyResultStructureModel[]): PropsFloorMapModel => {
    const floorMapModel = new PropsFloorMapModel();

    data?.forEach((floorData: ProjectSurveyResultStructureModel, floorIndex: number) => {
      const floorModel = new PropsFloorModel();
      floorModel.id = floorIndex + 1;
      floorModel.name = floorData.name;
      floorModel.code = floorData.metadata.code;
      floorModel.area = floorData.metadata.area;
      floorModel.purpose_usages = floorData?.metadata?.purpose_usages;

      floorMapModel.floor_infor?.push(floorModel);

      // Convert rooms within each floor
      floorData.items?.forEach((roomData: ProjectSurveyResultStructureModel, roomIndex: number) => {
        const roomModel = new PropsRoomModel();
        roomModel.id = `${floorIndex + 1}-${roomIndex + 1}`;
        roomModel.floor_id = floorModel.id;
        roomModel.floor_name = floorModel.name;
        roomModel.floor_code = floorModel.code;
        roomModel.room_id = roomIndex + 1;
        roomModel.room_type_name = roomData.metadata.room_type_name;
        roomModel.room_type_id = roomData.metadata.room_type_id;
        roomModel.room_category_name = roomData.metadata.room_class_name;
        roomModel.room_category_id = roomData.metadata.room_class_id;
        roomModel.room_total = floorData.items.length;

        // Convert unique rooms (PropsRoomUniqueModel instances)
        roomModel.rooms = floorData.items?.map((it, i) => {
          const uniqueRoom = new PropsRoomUniqueModel();
          uniqueRoom.id = `${roomModel.floor_code}${roomModel.room_category_name}${roomModel.room_type_name}${i + 1}`;
          uniqueRoom.parent_id = roomModel.id;
          uniqueRoom.room_name = roomData.name;
          uniqueRoom.room_area = roomData.metadata.area;
          uniqueRoom.room_price = String(roomData.metadata.price);
          uniqueRoom.image_ids = [{ id: roomData.metadata.cover_image_id, is_cover: true }, ...(roomData.metadata.image_ids ? roomData.metadata.image_ids.map(it => { return { id: it, is_cover: false } }) : [])];
          return uniqueRoom;
        })

        floorMapModel.room_infor?.push(roomModel);

        // Convert room settings (PropsRoomSettingModel instances)
        const roomSettingModel = new PropsRoomSettingModel();
        roomSettingModel.room_type = roomData.metadata.room_type_name;
        roomSettingModel.room_type_id = roomData.metadata.room_type_id;
        roomSettingModel.room_category = roomData.metadata.room_class_name;
        roomSettingModel.room_category_id = roomData.metadata.room_class_id;
        roomSettingModel.bedroom_count = roomData.metadata.bedroom_count;
        roomSettingModel.bathroom_count = roomData.metadata.bathroom_count;
        roomSettingModel.has_furniture = !!roomData.metadata.has_furniture;
        roomSettingModel.furnitures = roomData?.metadata?.furnitures

        floorMapModel?.room_setting?.push(roomSettingModel);
      });
    });

    floorMapModel.room_infor = mergeObjectsRooms(floorMapModel.room_infor);
    floorMapModel.room_setting = mergeObjects(floorMapModel.room_setting);
    return floorMapModel
  }

  console.log(convertStructureModelToFloorMap([
    {
      "prop_item_type": 1,
      "name": "T^ầng G",
      "metadata": {
        "code": "G",
        "area": "1000",
        "area_unit": "m2",
        "purpose_usages": [
          {
            "id": 2,
            "name": "park_the_car",
            "percentage": "100"
          }
        ]
      },
      "items": []
    },
    {
      "prop_item_type": 1,
      "name": "T^ầng 1",
      "metadata": {
        "code": "1",
        "area": "1000",
        "area_unit": "m2",
        "purpose_usages": [
          {
            "id": 1,
            "name": "to_stay",
            "percentage": "80"
          },
          {
            "id": 3,
            "name": "service_trade_short",
            "percentage": "20"
          }
        ]
      },
      "items": [
        {
          "prop_item_type": 2,
          "name": "101",
          "metadata": {
            "code": "1SStudio1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "102",
          "metadata": {
            "code": "1SStudio2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "103",
          "metadata": {
            "code": "1SStudio3",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "104",
          "metadata": {
            "code": "1SStudio4",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "105",
          "metadata": {
            "code": "1AStudio1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "106",
          "metadata": {
            "code": "1AStudio2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "107",
          "metadata": {
            "code": "1AStudio3",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "108",
          "metadata": {
            "code": "1AStudio4",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "109",
          "metadata": {
            "code": "1SStudio special1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 3,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "110",
          "metadata": {
            "code": "1SStudio special2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 3,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "111",
          "metadata": {
            "code": "1BStudio special1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 3,
            "room_class_name": "B",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "112",
          "metadata": {
            "code": "1BStudio special2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 3,
            "room_class_name": "B",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "113",
          "metadata": {
            "code": "1DStudio special1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 5,
            "room_class_name": "D",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 1,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "114",
          "metadata": {
            "code": "1DStudio special2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 5,
            "room_class_name": "D",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 1,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        }
      ]
    },
    {
      "prop_item_type": 1,
      "name": "T^ầng 2",
      "metadata": {
        "code": "2",
        "area": "1000",
        "area_unit": "m2",
        "purpose_usages": [
          {
            "id": 1,
            "name": "to_stay",
            "percentage": "100"
          }
        ]
      },
      "items": [
        {
          "prop_item_type": 2,
          "name": "215",
          "metadata": {
            "code": "2SStudio1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "216",
          "metadata": {
            "code": "2SStudio2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 1,
            "room_class_name": "S",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 4,
            "bathroom_count": 2,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "217",
          "metadata": {
            "code": "2AStudio1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "218",
          "metadata": {
            "code": "2AStudio2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 1,
            "room_type_name": "Studio",
            "room_class_id": 2,
            "room_class_name": "A",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "furnitures": [
              {
                "id": 2,
                "name": "N^ệm",
                "icon_name": "mattress-outline"
              },
              {
                "id": 1,
                "name": "M^áy h^út m^ùi",
                "icon_name": "hood-outline"
              }
            ]
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "219",
          "metadata": {
            "code": "2BStudio special1",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 3,
            "room_class_name": "B",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        },
        {
          "prop_item_type": 2,
          "name": "220",
          "metadata": {
            "code": "2BStudio special2",
            "area": 50,
            "area_unit": "m2",
            "room_type_id": 2,
            "room_type_name": "Studio special",
            "room_class_id": 3,
            "room_class_name": "B",
            "price": 15000000,
            "currency": "VND",
            "image_ids": [],
            "cover_image_id": null,
            "bedroom_count": 2,
            "bathroom_count": 1,
            "has_furniture": true,
            "furnitures": []
          },
          "items": []
        }
      ]
    }
  ] as any))

  return (
    <div className="flex flex-col gap-5">

      <div className="flex flex-col gap-0.5">
        <span className="text-llg text-gray-900 font-medium mb-2 mx-3">I. {t('general_features_amenities_and_services')}</span>
        <div className="flex flex-row gap-2 mx-3">
          <CreateProjectListCategories
            data={data.category_ids || []}
            onSelect={onSelectCategories}
            isUpdate={isUpdate}
          />
        </div>
        <CheckBox
          checked={data?.has_multiple_zone === 1 ? true : false}
          label={t('the_project_asset_has_a_house_or_building')!}
          className="text-blue-600 mx-1.5 "
          size="md"
          primary
          disabled
        />
      </div>
      <LocationOnTheMapDetail isUpdate={isUpdate} data={data?.map} checkShowContent={checkShowContent} />
      <FloorMapProject data={data} isUpdate={isUpdate} checkShowContent={checkShowContent} dataFloorMap={convertStructureModelToFloorMap(data.structure)} />
      <FeaturesProjectContainer isUpdate={isUpdate} data={data} checkShowContent={checkShowContent} />
      <LimitationProjectContainer isUpdate={isUpdate} data={data} checkShowContent={checkShowContent} />
      <ServiceProjectContainer isUpdate={isUpdate} data={data} checkShowContent={checkShowContent} />
    </div>
  )
})
